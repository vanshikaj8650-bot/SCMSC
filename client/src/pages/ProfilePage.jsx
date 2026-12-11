
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const ProfilePage = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const getProfile = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const response = await fetch(
                    'http://localhost:5000/api/auth/check',
                    {
                        method: 'GET',
                        headers: {
                            token: token
                        }
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {
                    setUser(data.user || data.userData || data.userInfo);
                } else {
                    setError(data.message || 'Unable to load profile');
                }

            } catch (err) {
                console.error('Profile Error:', err);
                setError('Unable to connect to server.');
            } finally {
                setLoading(false);
            }
        };

        getProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl">
                Loading profile...
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-600">
                    {error || 'Profile information not found'}
                </p>

                <Link to="/login" className="text-blue-600 underline">
                    Go to Login
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 p-6">

            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <h1 className="text-3xl font-bold text-center text-gray-800">
                        Welcome to SCMSC
                    </h1>

                    <p className="text-center text-gray-500 mt-2">
                        Smart Complaint Management System for Cities
                    </p>
                </div>

                {/* Profile Information */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">

                    <h2 className="text-2xl font-bold mb-6 text-gray-800">
                        My Profile
                    </h2>

                    <div className="space-y-4">

                        <div>
                            <label className="font-semibold text-gray-600">
                                Full Name
                            </label>
                            <p className="bg-gray-100 p-3 rounded-lg mt-1">
                                {user.fullName || 'Not available'}
                            </p>
                        </div>

                        <div>
                            <label className="font-semibold text-gray-600">
                                Email Address
                            </label>
                            <p className="bg-gray-100 p-3 rounded-lg mt-1">
                                {user.email || 'Not available'}
                            </p>
                        </div>

                        <div>
                            <label className="font-semibold text-gray-600">
                                Address
                            </label>
                            <p className="bg-gray-100 p-3 rounded-lg mt-1">
                                {user.address || 'Not available'}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Dashboard Options */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Dashboard
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Add Complaint */}
                    <Link
                        to="/complaint"
                        className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg hover:bg-blue-700 transition"
                    >
                        <div className="text-4xl mb-3">📝</div>

                        <h3 className="text-xl font-bold">
                            Add Complaint
                        </h3>

                        <p className="mt-2 text-blue-100">
                            Submit a new complaint about a city problem.
                        </p>
                    </Link>

                    {/* My Complaints */}
                    <Link
                        to="/my-complaints"
                        className="bg-green-600 text-white p-8 rounded-2xl shadow-lg hover:bg-green-700 transition"
                    >
                        <div className="text-4xl mb-3">📋</div>

                        <h3 className="text-xl font-bold">
                            My Complaints
                        </h3>

                        <p className="mt-2 text-green-100">
                            View your submitted complaints and their status.
                        </p>
                    </Link>

                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold mt-8 hover:bg-red-700 transition"
                >
                    Logout
                </button>

                <div className="text-center mt-5">
                    <Link to="/" className="text-blue-600 hover:underline">
                        Back to Home
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ProfilePage;
