import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { isAdminPasswordSet } from '../../lib/adminAuth';

// For this implementation, we use a simple local storage flag for "isLoggedIn"
// In a production app, you would use Supabase Auth session or a more secure JWT-based system.
export default function ProtectedRoute({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        const checkAuth = () => {
            const loggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
            setIsAuthenticated(loggedIn);
        };
        checkAuth();
    }, []);

    if (isAuthenticated === null) return null; // Loading state

    return isAuthenticated ? children : <Navigate to="/" />;
}
