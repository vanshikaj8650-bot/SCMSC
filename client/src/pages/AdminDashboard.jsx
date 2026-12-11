import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [trendView, setTrendView] = useState('daily');
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('All');

    // Fetch all complaints
    const fetchComplaints = async () => {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/admin-login');
                return;
            }

            const response = await fetch(
                'http://localhost:5000/api/complaint',
                {
                    method: 'GET',
                    headers: { token }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch complaints');
            }

            setComplaints(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error('Fetch Error:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Update complaint status
    const handleStatusChange = async (complaintId, newStatus) => {
        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/complaint/${complaintId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        token
                    },
                    body: JSON.stringify({ status: newStatus })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to update status');
            }

            setComplaints(prev =>
                prev.map(complaint =>
                    complaint._id === complaintId
                        ? { ...complaint, status: newStatus }
                        : complaint
                )
            );

            alert('Complaint status updated successfully!');

        } catch (error) {
            console.error('Status Update Error:', error);
            alert(error.message);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin-login');
    };

    // Status counts
    const pending = complaints.filter(
        c => (c.status || 'Pending').toLowerCase() === 'pending'
    ).length;

    const inProgress = complaints.filter(
        c => c.status?.toLowerCase() === 'in progress'
    ).length;

    const resolved = complaints.filter(
        c => c.status?.toLowerCase() === 'resolved'
    ).length;

    // Priority counts
    const highPriority = complaints.filter(
        c => c.aiPriority === 'High'
    ).length;

    const mediumPriority = complaints.filter(
        c => c.aiPriority === 'Medium'
    ).length;

    const lowPriority = complaints.filter(
        c => c.aiPriority === 'Low'
    ).length;

    // Category analytics
    const categories = [
        'Road Damage',
        'Garbage Collection',
        'Water Supply',
        'Streetlight Issues',
        'Drainage Problems',
        'Other'
    ];

    const categoryCounts = categories.map(category => ({
        name: category,
        count: complaints.filter(
            c => c.aiCategory === category
        ).length
    }));

    const maxCategoryCount = Math.max(
        ...categoryCounts.map(c => c.count),
        1
    );

    // Resolution percentage
    const resolutionRate = complaints.length
        ? Math.round((resolved / complaints.length) * 100)
        : 0;

    // Priority filter
    const filteredComplaints = complaints.filter(complaint =>
        priorityFilter === 'All' ||
        complaint.aiPriority === priorityFilter
    );


    // CITY-WISE COMPLAINT HEATMAP
    const cityCounts = Object.values(
        complaints.reduce((acc, complaint) => {
            const cityName = complaint.city?.trim() || 'City Not Provided';
            const key = cityName.toLowerCase();

            if (!acc[key]) {
                acc[key] = {
                    name: cityName,
                    count: 0
                };
            }

            acc[key].count++;
            return acc;
        }, {})
    ).sort((a, b) => b.count - a.count);

    const maxCityComplaints = Math.max(
        ...cityCounts.map(city => city.count),
        1
    );


    const getCityHeatColor = count => {
        const intensity = count / maxCityComplaints;

        if (intensity >= 0.75) return '#fecaca';
        if (intensity >= 0.50) return '#fed7aa';
        if (intensity >= 0.25) return '#fef08a';
        return '#bbf7d0';
    };


    // OVERDUE COMPLAINT ALERTS
    const now = new Date();

    const overdueComplaints = complaints
        .filter(complaint => {
            if (
                complaint.status === 'Resolved' ||
                !complaint.createdAt
            ) {
                return false;
            }

            const ageInDays = Math.floor(
                (now - new Date(complaint.createdAt)) /
                (1000 * 60 * 60 * 24)
            );

            if (complaint.status === 'Pending') {
                return ageInDays > 3;
            }

            if (complaint.status === 'In Progress') {
                return ageInDays > 7;
            }

            return false;
        })
        .map(complaint => {
            const ageInDays = Math.floor(
                (now - new Date(complaint.createdAt)) /
                (1000 * 60 * 60 * 24)
            );

            const limit =
                complaint.status === 'Pending' ? 3 : 7;

            return {
                ...complaint,
                ageInDays,
                overdueDays: ageInDays - limit
            };
        })
        .sort((a, b) => b.overdueDays - a.overdueDays);

    // Complaint trends: daily, weekly and monthly
    const getTrendData = () => {
        const now = new Date();
        const buckets = [];

        if (trendView === 'daily') {
            for (let i = 6; i >= 0; i--) {
                const date = new Date(now);
                date.setDate(now.getDate() - i);

                buckets.push({
                    key: date.toDateString(),
                    label: date.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short'
                    }),
                    complaints: 0
                });
            }
        } else if (trendView === 'weekly') {
            for (let i = 7; i >= 0; i--) {
                const date = new Date(now);
                date.setDate(now.getDate() - i * 7);

                const start = new Date(date);
                start.setDate(date.getDate() - date.getDay());
                start.setHours(0, 0, 0, 0);

                const end = new Date(start);
                end.setDate(start.getDate() + 7);

                buckets.push({
                    key: start.getTime(),
                    start,
                    end,
                    label: `Week ${start.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short'
                    })}`,
                    complaints: 0
                });
            }
        } else {
            for (let i = 5; i >= 0; i--) {
                const date = new Date(
                    now.getFullYear(),
                    now.getMonth() - i,
                    1
                );

                buckets.push({
                    key: `${date.getFullYear()}-${date.getMonth()}`,
                    year: date.getFullYear(),
                    month: date.getMonth(),
                    label: date.toLocaleDateString('en-IN', {
                        month: 'short',
                        year: '2-digit'
                    }),
                    complaints: 0
                });
            }
        }
        complaints.forEach(complaint => {
            if (!complaint.createdAt) return;

            const created = new Date(complaint.createdAt);
            if (Number.isNaN(created.getTime())) return;

            if (trendView === 'daily') {
                const bucket = buckets.find(
                    item => item.key === created.toDateString()
                );
                if (bucket) bucket.complaints++;
            } else if (trendView === 'weekly') {
                const bucket = buckets.find(
                    item => created >= item.start && created < item.end
                );
                if (bucket) bucket.complaints++;
            } else {
                const bucket = buckets.find(
                    item =>
                        item.year === created.getFullYear() &&
                        item.month === created.getMonth()
                );
                if (bucket) bucket.complaints++;
            }
        });

        return buckets;
    };

    const trendData = getTrendData();

    const priorityChartData = [
        { name: 'High', value: highPriority },
        { name: 'Medium', value: mediumPriority },
        { name: 'Low', value: lowPriority }
    ].filter(item => item.value > 0);

    const chartColors = ['#dc2626', '#f59e0b', '#16a34a'];


    const cardStyle = {
        background: '#ffffff',
        borderRadius: '12px',
        padding: '20px',
        flex: '1 1 170px',
        minWidth: '150px',
        boxShadow: '0 3px 12px rgba(0,0,0,0.06)',
        border: '1px solid #e5e7eb'
    };

    const sectionStyle = {
        background: '#ffffff',
        padding: '22px',
        borderRadius: '14px',
        boxShadow: '0 3px 12px rgba(0,0,0,0.06)',
        border: '1px solid #e5e7eb',
        marginBottom: '25px'
    };

    const barRow = (name, count, total, color) => (
        <div key={name} style={{ marginBottom: '18px' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '7px',
                fontSize: '14px'
            }}>
                <strong>{name}</strong>
                <strong>{count}</strong>
            </div>

            <div style={{
                height: '12px',
                background: '#e5e7eb',
                borderRadius: '20px',
                overflow: 'hidden'
            }}>
                <div style={{
                    height: '100%',
                    width: `${total ? (count / total) * 100 : 0}%`,
                    background: color,
                    borderRadius: '20px',
                    transition: 'width 0.4s ease'
                }} />
            </div>
        </div>
    );


    // EXPORT COMPLAINTS AS CSV
    const exportComplaintsCSV = () => {
        if (complaints.length === 0) {
            alert('No complaints available to export.');
            return;
        }

        const headers = [
            'Complaint ID',
            'City',
            'State',
            'Address',
            'Category',
            'Department',
            'Priority',
            'Description',
            'Status',
            'Submitted Date'
        ];

        const rows = complaints.map(complaint => [
            complaint._id,
            complaint.city,
            complaint.state,
            complaint.address,
            complaint.aiCategory,
            complaint.aiDepartment,
            complaint.aiPriority,
            complaint.description,
            complaint.status,
            complaint.createdAt
                ? new Date(complaint.createdAt).toLocaleDateString('en-IN')
                : ''
        ]);

        const csvContent = [headers, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value ?? '').replace(/"/g, '""')}"`
                ).join(',')
            )
            .join('\n');

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'SCMSC_Complaint_Report.csv';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };


    if (loading) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                Loading dashboard...
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            padding: '30px',
            background: '#f3f6fb',
            fontFamily: 'Arial, sans-serif'
        }}>

            {/* HEADER */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px',
                marginBottom: '25px'
            }}>
                <div>
                    <h1 style={{
                        fontSize: '30px',
                        fontWeight: 'bold',
                        color: '#172554'
                    }}>
                        Smart City Admin Dashboard
                    </h1>
                    <p style={{ color: '#64748b', marginTop: '6px' }}>
                        Monitor and manage civic complaints
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={fetchComplaints}
                        style={{
                            padding: '10px 18px',
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            borderRadius: '7px',
                            cursor: 'pointer'
                        }}
                    >
                        Refresh
                    </button>


                    <button
                        onClick={exportComplaintsCSV}
                        style={{
                            padding: '10px 18px',
                            background: '#16a34a',
                            color: 'white',
                            border: 'none',
                            borderRadius: '7px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        ⬇ Download Complaint Report
                    </button>

                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '10px 18px',
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '7px',
                            cursor: 'pointer'
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {error && (
                <p style={{ color: 'red', marginBottom: '20px' }}>
                    {error}
                </p>
            )}

            {!error && (
                <>
                    {/* OVERVIEW CARDS */}
                    <h2 style={headingStyle}>Complaint Overview</h2>

                    <div style={flexCardsStyle}>
                        <div style={cardStyle}>
                            <p style={mutedStyle}>Total Complaints</p>
                            <h2 style={numberStyle}>{complaints.length}</h2>
                        </div>

                        <div style={cardStyle}>
                            <p style={mutedStyle}>Pending</p>
                            <h2 style={{ ...numberStyle, color: '#2563eb' }}>
                                {pending}
                            </h2>
                        </div>
                        <div style={cardStyle}>
                            <p style={mutedStyle}>In Progress</p>
                            <h2 style={{ ...numberStyle, color: '#d97706' }}>
                                {inProgress}
                            </h2>
                        </div>

                        <div style={cardStyle}>
                            <p style={mutedStyle}>Resolved</p>
                            <h2 style={{ ...numberStyle, color: '#16a34a' }}>
                                {resolved}
                            </h2>
                        </div>
                    </div>

                    {/* RESOLUTION RATE */}
                    <div style={sectionStyle}>
                        <h2 style={headingStyle}>Resolution Performance</h2>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '25px',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{
                                fontSize: '38px',
                                fontWeight: 'bold',
                                color: '#16a34a'
                            }}>
                                {resolutionRate}%
                            </div>

                            <div style={{ flex: '1', minWidth: '180px' }}>
                                <p style={mutedStyle}>
                                    Percentage of complaints resolved
                                </p>

                                <div style={{
                                    height: '15px',
                                    background: '#e5e7eb',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    marginTop: '10px'
                                }}>
                                    <div style={{
                                        width: `${resolutionRate}%`,
                                        height: '100%',
                                        background: '#16a34a',
                                        borderRadius: '20px'
                                    }} />
                                </div>

                                <p style={{
                                    fontSize: '13px',
                                    color: '#64748b',
                                    marginTop: '7px'
                                }}>
                                    {resolved} out of {complaints.length} complaints resolved
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* STATUS ANALYTICS */}
                    <div style={sectionStyle}>
                        <h2 style={headingStyle}>Complaint Status Analytics</h2>

                        {barRow('Pending', pending, complaints.length, '#3b82f6')}
                        {barRow('In Progress', inProgress, complaints.length, '#f59e0b')}
                        {barRow('Resolved', resolved, complaints.length, '#22c55e')}
                    </div>

                    {/* PRIORITY ANALYTICS */}


                    {/* CATEGORY ANALYTICS */}


                    {/* INTERACTIVE ANALYTICS */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '22px',
                        marginBottom: '25px'
                    }}>

                        {/* COMPLAINT TREND CHART */}
                        <div style={sectionStyle}>
                            <h2 style={headingStyle}>Complaint Trends</h2>
                            <p style={mutedStyle}>
                                Track complaint submissions over time
                            </p>

                            <select
                                value={trendView}
                                onChange={e => setTrendView(e.target.value)}
                                style={{
                                    padding: '9px',
                                    marginTop: '15px',
                                    marginBottom: '15px',
                                    borderRadius: '6px',
                                    border: '1px solid #cbd5e1'
                                }}
                            >
                                <option value="daily">Daily — Last 7 Days</option>
                                <option value="weekly">Weekly — Last 8 Weeks</option>
                                <option value="monthly">Monthly — Last 6 Months</option>
                            </select>

                            <div style={{ width: '100%', height: '280px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={trendData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="label" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Bar
                                            dataKey="complaints"
                                            name="Complaints"
                                            fill="#2563eb"
                                            radius={[6, 6, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* PRIORITY PIE CHART */}
                        <div style={sectionStyle}>
                            <h2 style={headingStyle}>AI Priority Distribution</h2>
                            <p style={mutedStyle}>
                                Distribution of AI-assigned priorities
                            </p>

                            <div style={{ width: '100%', height: '310px' }}>
                                {priorityChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={priorityChartData}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="45%"
                                                outerRadius={100}
                                                label
                                            >
                                                {priorityChartData.map((entry, index) => (
                                                    <Cell
                                                        key={entry.name}
                                                        fill={chartColors[index]}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <p style={{ textAlign: 'center', paddingTop: '100px' }}>
                                        No priority data available yet.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* CATEGORY BAR CHART */}
                        <div style={sectionStyle}>
                            <h2 style={headingStyle}>Complaints by Category</h2>
                            <p style={mutedStyle}>
                                Compare complaints in each category
                            </p>

                            <div style={{ width: '100%', height: '300px', marginTop: '15px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={categoryCounts} layout="vertical">
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis type="number" allowDecimals={false} />
                                        <YAxis
                                            type="category"
                                            dataKey="name"
                                            width={125}
                                            tick={{ fontSize: 11 }}
                                        />
                                        <Tooltip />
                                        <Bar
                                            dataKey="count"
                                            name="Complaints"
                                            fill="#6366f1"
                                            radius={[0, 6, 6, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                    </div>


                    {/* CITY-WISE COMPLAINT HEATMAP */}
                    <div style={sectionStyle}>
                        <h2 style={headingStyle}>City-wise Complaint Heatmap</h2>

                        <p style={mutedStyle}>
                            Identify cities with the highest number of complaints.
                        </p>

                        {cityCounts.length > 0 ? (
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                                gap: '16px',
                                marginTop: '20px'
                            }}>
                                {cityCounts.map(city => (
                                    <div
                                        key={city.name}
                                        style={{
                                            background: getCityHeatColor(city.count),
                                            padding: '22px',
                                            borderRadius: '12px',
                                            textAlign: 'center'
                                        }}
                                    >
                                        <h3 style={{ color: '#1e293b' }}>
                                            {city.name}
                                        </h3>

                                        <p style={{
                                            fontSize: '30px',
                                            fontWeight: 'bold',
                                            color: '#1e293b',
                                            margin: 0
                                        }}>
                                            {city.count}
                                        </p>

                                        <p style={{ color: '#475569' }}>
                                            Complaints
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No city-wise complaint data available.</p>
                        )}
                    </div>


                    {/* OVERDUE COMPLAINT ALERTS */}
                    <div style={{
                        ...sectionStyle,
                        borderLeft: '5px solid #dc2626'
                    }}>
                        <h2 style={headingStyle}>
                            Overdue Complaint Alerts
                        </h2>

                        <p style={mutedStyle}>
                            Complaints that have exceeded their expected resolution time.
                        </p>

                        <div style={{
                            background: '#fef2f2',
                            padding: '16px',
                            borderRadius: '10px',
                            marginTop: '15px',
                            marginBottom: '20px'
                        }}>
                            <h3 style={{
                                color: '#b91c1c',
                                fontSize: '28px',
                                margin: 0
                            }}>
                                {overdueComplaints.length}
                            </h3>
                            <p style={{ color: '#991b1b', margin: '5px 0 0' }}>
                                Total Overdue Complaints
                            </p>
                        </div>

                        {overdueComplaints.length === 0 ? (
                            <p style={{ color: '#15803d' }}>
                                No overdue complaints. Great work!
                            </p>
                        ) : (
                            overdueComplaints.map(complaint => (
                                <div
                                    key={complaint._id}
                                    style={{
                                        border: '1px solid #fecaca',
                                        padding: '16px',
                                        borderRadius: '10px',
                                        marginBottom: '12px',
                                        background: '#fffafa'
                                    }}
                                >
                                    <h3 style={{ color: '#991b1b' }}>
                                        {complaint.city || 'Unknown City'}
                                    </h3>

                                    <p>
                                        <strong>Category:</strong>{' '}
                                        {complaint.aiCategory || 'Uncategorized'}
                                    </p>

                                    <p>
                                        <strong>Priority:</strong>{' '}
                                        {complaint.aiPriority || 'Not assigned'}
                                    </p>

                                    <p>
                                        <strong>Status:</strong> {complaint.status}
                                    </p>

                                    <p>
                                        <strong>Waiting:</strong>{' '}
                                        {complaint.ageInDays} days
                                    </p>

                                    <p style={{
                                        color: '#dc2626',
                                        fontWeight: 'bold'
                                    }}>
                                        Overdue by {complaint.overdueDays} days
                                    </p>
                                </div>
                            ))
                        )}
                    </div>


                    {/* ALL COMPLAINTS */}
                    <div style={sectionStyle}>
                        <h2 style={headingStyle}>All Complaints</h2>

                        <div style={{ marginBottom: '20px' }}>
                            <label>
                                <strong>Filter by Priority: </strong>
                            </label>

                            <select
                                value={priorityFilter}
                                onChange={e => setPriorityFilter(e.target.value)}
                                style={{
                                    padding: '9px',
                                    marginLeft: '10px',
                                    borderRadius: '6px',
                                    border: '1px solid #cbd5e1'
                                }}
                            >
                                <option value="All">All Complaints</option>
                                <option value="High">High Priority</option>
                                <option value="Medium">Medium Priority</option>
                                <option value="Low">Low Priority</option>
                            </select>
                        </div>

                        {filteredComplaints.length === 0 ? (
                            <p style={{ color: '#64748b' }}>
                                No complaints found for this filter.
                            </p>
                        ) : (
                            filteredComplaints.map(complaint => (
                                <div
                                    key={complaint._id}
                                    style={{
                                        border: '1px solid #e2e8f0',
                                        padding: '20px',
                                        marginBottom: '18px',
                                        borderRadius: '10px',
                                        background: '#ffffff'
                                    }}
                                >
                                    <h3 style={{
                                        fontSize: '20px',
                                        fontWeight: 'bold'
                                    }}>
                                        {complaint.city}, {complaint.state}
                                    </h3>

                                    <p style={{ marginTop: '10px' }}>
                                        <strong>Address:</strong> {complaint.address}
                                    </p>

                                    <p style={{ marginTop: '8px' }}>
                                        <strong>Description:</strong>{' '}
                                        {complaint.description || 'Not provided'}
                                    </p>

                                    <p style={{ marginTop: '8px' }}>
                                        <strong>Submitted By:</strong>{' '}
                                        {complaint.user?.email || 'Unknown'}
                                    </p>

                                    <div style={{ marginTop: '12px' }}>
                                        <strong>Status: </strong>

                                        <select
                                            value={complaint.status || 'Pending'}
                                            onChange={e =>
                                                handleStatusChange(
                                                    complaint._id,
                                                    e.target.value
                                                )
                                            }
                                            style={{
                                                padding: '8px',
                                                marginLeft: '10px',
                                                borderRadius: '5px'
                                            }}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Resolved">Resolved</option>
                                        </select>
                                    </div>

                                    <div style={{
                                        background: '#eff6ff',
                                        padding: '15px',
                                        borderRadius: '8px',
                                        marginTop: '18px'
                                    }}>
                                        <h3 style={{
                                            fontWeight: 'bold',
                                            marginBottom: '10px'
                                        }}>
                                            AI Complaint Analysis
                                        </h3>

                                        <p>
                                            <strong>Category:</strong>{' '}
                                            {complaint.aiCategory || 'Not analyzed'}
                                        </p>

                                        <p style={{ marginTop: '6px' }}>
                                            <strong>Department:</strong>{' '}
                                            {complaint.aiDepartment || 'Not assigned'}
                                        </p>

                                        <p style={{ marginTop: '6px' }}>
                                            <strong>Priority:</strong>{' '}
                                            <span style={{
                                                fontWeight: 'bold',
                                                color:
                                                    complaint.aiPriority === 'High'
                                                        ? '#dc2626'
                                                        : complaint.aiPriority === 'Medium'
                                                            ? '#d97706'
                                                            : '#16a34a'
                                            }}>
                                                {complaint.aiPriority || 'Medium'}
                                            </span>
                                        </p>

                                        <p style={{ marginTop: '6px' }}>
                                            <strong>AI Summary:</strong>{' '}
                                            {complaint.aiSummary || 'No summary available'}
                                        </p>
                                    </div>

                                    {complaint.imageUrl && (
                                        <div style={{ marginTop: '15px' }}>
                                            <strong>Complaint Image:</strong>
                                            <br />

                                            <img
                                                src={complaint.imageUrl}
                                                alt="Complaint"
                                                style={{
                                                    width: '170px',
                                                    height: '130px',
                                                    objectFit: 'cover',
                                                    borderRadius: '7px',
                                                    marginTop: '8px'
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

const headingStyle = {
    fontSize: '21px',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '18px'
};

const mutedStyle = {
    color: '#64748b',
    fontSize: '14px'
};

const numberStyle = {
    fontSize: '30px',
    fontWeight: 'bold',
    marginTop: '10px'
};

const flexCardsStyle = {
    display: 'flex',
    gap: '18px',
    flexWrap: 'wrap',
    marginBottom: '25px'
};

export default AdminDashboard;
