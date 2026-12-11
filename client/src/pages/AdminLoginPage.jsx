
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAdminLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setLoading(true);

            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();
            console.log("Admin Login Response:", JSON.stringify(data, (key, value) => key === "token" ? "[HIDDEN]" : value, 2));

            if (data.success) {
                const role = data.role || data.userData?.role;

                if (role !== 'admin') {
                    setError('Access denied! You are not an admin.');
                    return;
                }

                localStorage.setItem('token', data.token);

                alert('Admin login successful!');
                navigate('/admin-dashboard');

            } else {
                setError(data.message || 'Invalid email or password');
            }

        } catch (error) {
            console.error('Admin Login Error:', error);
            setError('Unable to connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200 px-4">
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

                <div className="text-center mb-7">
                    <div className="text-5xl mb-3">🛡️</div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Login
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Login to SCMSC Administration Panel
                    </p>
                </div>

                <form onSubmit={handleAdminLogin}>
                    <div className="mb-5">
                        <label className="block text-gray-700 font-medium mb-2">
                            Admin Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter admin email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm mb-4">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Login as Admin'}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
                        Login as User
                    </Link>
                </div>

                <div className="text-center mt-4">
                    <Link to="/" className="text-gray-500 hover:text-indigo-600">
                        Back to Home
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default AdminLoginPage;
