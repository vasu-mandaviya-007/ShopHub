
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const PublicRoute = () => {

    const { isAuthenticated } = useAuthContext();

    return isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <Outlet />;
};

export default PublicRoute;