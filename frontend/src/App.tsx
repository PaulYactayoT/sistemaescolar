import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import { Rol } from './types/User';
import Layout from './components/Layout';
import React from 'react';

import AdminDashboard from './pages/admin/AdminDashboard';
import DocenteDashboard from './pages/docente/DocenteDashboard';
import PadreDashboard from './pages/padre/PadreDashboard';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactElement; allowedRoles: Rol[] }) => {
    const { isAuthenticated, hasRole } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!hasRole(allowedRoles)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return (
        <Layout>
            {children}
        </Layout>
    );
};

const EstudianteDashboard = () => <div className="page-container"><h1>Dashboard Estudiante</h1><p>Visualización de notas y asistencias</p></div>;
const Unauthorized = () => <div className="page-container text-center py-20">
    <h1 className="text-4xl font-bold text-red-500 mb-4">Acceso Denegado</h1>
    <p className="text-gray-400">No tienes permisos para acceder a esta página.</p>
</div>;

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={[Rol.ADMIN]}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Docente Routes */}
                    <Route
                        path="/docente/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={[Rol.DOCENTE]}>
                                <DocenteDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Padre Routes */}
                    <Route
                        path="/padre/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={[Rol.PADRE]}>
                                <PadreDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Estudiante Routes */}
                    <Route
                        path="/estudiante/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={[Rol.ESTUDIANTE]}>
                                <EstudianteDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
