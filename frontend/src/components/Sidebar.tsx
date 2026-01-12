import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    ClipboardCheck,
    FileSpreadsheet,
    LogOut,
    UserCircle,
    GraduationCap
} from 'lucide-react';
import { Rol } from '../types/User';
import './Sidebar.css';

const Sidebar = () => {
    const { user, logout, hasRole } = useAuth();
    const location = useLocation();

    const getDashboardPath = () => {
        if (!user) return '/login';
        const role = user.rol.toLowerCase();
        return role === 'administrador' ? '/admin/dashboard' : `/${role}/dashboard`;
    };

    const links = [
        { name: 'Dashboard', path: getDashboardPath(), icon: <LayoutDashboard size={20} /> },
    ];

    if (hasRole([Rol.ADMIN])) {
        links.push(
            { name: 'Usuarios', path: '/admin/usuarios', icon: <Users size={20} /> },
            { name: 'Cursos', path: '/admin/cursos', icon: <BookOpen size={20} /> }
        );
    }

    if (hasRole([Rol.DOCENTE])) {
        links.push(
            { name: 'Mis Cursos', path: '/docente/cursos', icon: <BookOpen size={20} /> },
            { name: 'Asistencia', path: '/docente/asistencia', icon: <ClipboardCheck size={20} /> },
            { name: 'Notas', path: '/docente/notas', icon: <FileSpreadsheet size={20} /> }
        );
    }

    if (hasRole([Rol.PADRE])) {
        links.push(
            { name: 'Mis Hijos', path: '/padre/hijos', icon: <GraduationCap size={20} /> },
            { name: 'Asistencias', path: '/padre/asistencias', icon: <ClipboardCheck size={20} /> },
            { name: 'Notas', path: '/padre/notas', icon: <FileSpreadsheet size={20} /> }
        );
    }

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <BookOpen size={28} />
                    <h1 className="sidebar-title">Colegio Gestión</h1>
                </div>
                <div className="user-info">
                    <UserCircle size={16} />
                    <span className="sidebar-user">{user?.username}</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                    >
                        {link.icon}
                        <span>{link.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={logout} className="logout-btn">
                    <LogOut size={20} />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
