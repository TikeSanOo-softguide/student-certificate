import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/Layout';
import Dashboard from '@/pages/dashboard/Dashboard';
import Students from '@/pages/students/Students';
import Courses from '@/pages/courses/Courses';
import Townships from '@/pages/townships/Townships';
import Users from '@/pages/users/Users';
import Login from '@/pages/login/Login';
import ProtectedRoute from '../route/ProtectedRoute/ProtectedRoute';

const Router = () => {
  return (
    <Routes>
      {/* DEFAULT → LOGIN */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Login page (no layout) */}
      <Route path="/login" element={<Login />} />

      {/* Protected pages with Layout */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/townships" element={<Townships />} />
        <Route path="/users" element={<Users />} />
      </Route>
    </Routes>
  );
};

export default Router;
