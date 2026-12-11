import AdminDashboard from './pages/AdminDashboard';
import { Routes, Route } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import ComplaintPage from './pages/ComplaintPage';
import MyComplaints from './pages/MyComplaints';
import AdminLoginPage from './pages/AdminLoginPage';

import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
    return (
        <div>
            <Routes>

                {/* PUBLIC PAGES */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/admin-login" element={<AdminLoginPage />} />

                {/* USER PANEL */}
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute allowedRole="user">
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/complaint"
                    element={
                        <ProtectedRoute allowedRole="user">
                            <ComplaintPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-complaints"
                    element={
                        <ProtectedRoute allowedRole="user">
                            <MyComplaints />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN PANEL */}
                <Route
    path="/admin-dashboard"
    element={
        <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
        </ProtectedRoute>
    }
/>

            </Routes>
        </div>
    );
};

export default App;
