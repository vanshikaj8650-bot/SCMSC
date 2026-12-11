
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {

    const [loading, setLoading] = useState(true);
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const token = localStorage.getItem('token');

                if (!token) {
                    setAuthorized(false);
                    setLoading(false);
                    return;
                }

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

                const role = data.role || data.user?.role;

                if (response.ok && data.success && role === allowedRole) {
                    setAuthorized(true);
                } else {
                    setAuthorized(false);
                }

            } catch (error) {
                console.error('Authentication Error:', error);
                setAuthorized(false);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();

    }, [allowedRole]);

    if (loading) {
        return <h2>Checking authentication...</h2>;
    }

    if (!authorized) {
        return <Navigate to={allowedRole === 'admin' ? '/admin-login' : '/login'} replace />;
    }

    return children;
};

export default ProtectedRoute;
