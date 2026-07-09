import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {

    const { user, isUserLoading } = useAuth(); 

    if (isUserLoading) {
        return <div className='min-h-screen'>Loading...</div>;
    }

    return user ? <Navigate to="/" replace /> : <Outlet />;

}

export default ProtectedRoute;