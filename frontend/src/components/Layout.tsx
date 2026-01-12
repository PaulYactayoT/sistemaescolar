import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import React from 'react';
import './Layout.css';

const Layout = ({ children }: { children?: React.ReactNode }) => {
    return (
        <div className="layout-container" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
            <Sidebar />
            <div className="main-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
                <Navbar />
                <main className="main-content" style={{ flex: 1, padding: '2rem' }}>
                    {children || <Outlet />}
                </main>
            </div>
        </div>
    );
};

export default Layout;
