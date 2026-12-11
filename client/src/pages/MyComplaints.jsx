
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';

const MyComplaints = () => {
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    // FETCH MY COMPLAINTS
    useEffect(() => {
        const fetchComplaints = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const response = await fetch(
                    'http://localhost:5000/api/complaint/my',
                    {
                        method: 'GET',
                        headers: {
                            token: token
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setComplaints(Array.isArray(data) ? data : []);
                } else {
                    setError(data.message || 'Unable to fetch complaints');
                }

            } catch (err) {
                console.error('Complaint Error:', err);
                setError('Unable to connect to server.');
            } finally {
                setLoading(false);
            }
        };

        fetchComplaints();
    }, [navigate]);


    // SOCKET.IO: RECEIVE LIVE STATUS UPDATES
    useEffect(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            return;
        }

        const socket = io('http://localhost:5000', {
            auth: {
                token: token
            }
        });

        socket.on('connect', () => {
            console.log('Connected to Socket.IO:', socket.id);
        });

        socket.on('complaint-status-updated', (updatedComplaint) => {
            console.log('Complaint status updated:', updatedComplaint);

            setComplaints((previousComplaints) =>
                previousComplaints.map((complaint) =>
                    complaint._id === updatedComplaint._id
                        ? { ...complaint, status: updatedComplaint.status }
                        : complaint
                )
            );
        });

        socket.on('connect_error', (err) => {
            console.error('Socket connection error:', err.message);
        });

        return () => {
            socket.disconnect();
        };
    }, []);


    // DELETE COMPLAINT
    const handleDelete = async (complaintId) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this complaint?'
        );

        if (!confirmDelete) {
            return;
        }

        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setDeletingId(complaintId);
            setError('');

            const response = await fetch(
                `http://localhost:5000/api/complaint/${complaintId}`,
                {
                    method: 'DELETE',
                    headers: {
                        token: token
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setComplaints((previousComplaints) =>
                    previousComplaints.filter(
                        (complaint) => complaint._id !== complaintId
                    )
                );

                alert('Complaint deleted successfully!');
            } else {
                setError(data.message || 'Failed to delete complaint.');
            }

        } catch (err) {
            console.error('Delete Complaint Error:', err);
            setError('Unable to connect to server.');
        } finally {
            setDeletingId(null);
        }
    };


    // STATUS COLOR
    const getStatusColor = (status) => {
        if (status === 'Resolved') {
            return 'bg-green-100 text-green-700';
        }

        if (status === 'In Progress') {
            return 'bg-yellow-100 text-yellow-700';
        }

        return 'bg-blue-100 text-blue-700';
    };


    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading your complaints...
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 p-6">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold text-center mb-8">
                    My Complaints
                </h1>

                {error && (
                    <p className="text-red-600 text-center mb-4">
                        {error}
                    </p>
                )}

                {!error && complaints.length === 0 && (
                    <div className="bg-white rounded-xl shadow p-8 text-center">
                        <p className="text-gray-600 text-lg">
                            You have not submitted any complaints yet.
                        </p>

                        <Link
                            to="/complaint"
                            className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg"
                        >
                            Add Your First Complaint
                        </Link>
                    </div>
                )}

                <div className="space-y-5">

                    {complaints.map((complaint) => (
                        <div
                            key={complaint._id}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >

                            <div className="flex justify-between items-center gap-3 flex-wrap">

                                <h2 className="text-xl font-bold">
                                    {complaint.city}, {complaint.state}
                                </h2>

                                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(complaint.status)}`}>
                                    {complaint.status}
                                </span>

                            </div>

                            <p className="text-gray-600 mt-3">
                                <strong>Address:</strong> {complaint.address}
                            </p>

                            {complaint.imageUrl && (
                                <img
                                    src={complaint.imageUrl}
                                    alt="Complaint"
                                    className="mt-4 w-full max-w-sm rounded-lg"
                                />
                            )}

                            <p className="text-sm text-gray-500 mt-4">
                                Submitted on: {
                                    complaint.createdAt
                                        ? new Date(complaint.createdAt).toLocaleDateString()
                                        : 'Not available'
                                }
                            </p>

                            <button
                                onClick={() => handleDelete(complaint._id)}
                                disabled={deletingId === complaint._id}
                                className="mt-5 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50"
                            >
                                {deletingId === complaint._id
                                    ? 'Deleting...'
                                    : 'Delete Complaint'}
                            </button>

                        </div>
                    ))}

                </div>

                <div className="text-center mt-8">
                    <Link
                        to="/profile"
                        className="text-blue-700 underline font-semibold"
                    >
                        Back to Profile
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default MyComplaints;

