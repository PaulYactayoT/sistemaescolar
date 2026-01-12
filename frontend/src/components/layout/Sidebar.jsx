import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, ShoppingCart, Package, Users, LogOut, FileText } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Ventas', path: '/ventas', icon: <ShoppingCart size={20} /> },
        { name: 'Productos', path: '/productos', icon: <Package size={20} /> },
        { name: 'Clientes', path: '/clientes', icon: <Users size={20} /> },
    ];

    if (user?.rol === 'ADMIN') {
        links.push({ name: 'Reportes', path: '/reportes', icon: <FileText size={20} /> });
    }

    const isActive = (path) => location.pathname === path;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h1 className="sidebar-title">Bodega System</h1>
                <p className="sidebar-user">Bienvenido, {user?.username}</p>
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
