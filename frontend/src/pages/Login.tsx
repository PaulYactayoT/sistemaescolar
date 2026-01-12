import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/auth.api';
import '../styles/Login.css';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authAPI.login({ username, password });
            console.log('Login response:', response);
            login(response);

            // Redirect based on role (case-insensitive)
            // Redirect based on role (case-insensitive)
            const role = response.rol.toLowerCase();
            switch (role) {
                case 'admin':  // Changed from 'administrador' to match DB value
                case 'administrador': // Keeping for backward compatibility if needed
                case 'role_admin':
                    navigate('/admin/dashboard');
                    break;
                case 'docente':
                    navigate('/docente/dashboard');
                    break;
                case 'padre':
                    navigate('/padre/dashboard');
                    break;
                case 'estudiante':
                    navigate('/estudiante/dashboard');
                    break;
                default:
                    console.log('No matching role found:', role);
                    navigate('/');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Sistema Escolar</h1>
                    <p>Gestión Educativa Integral</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Usuario</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Nombre de usuario"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            disabled={loading}
                        />
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn-login" disabled={loading}>
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <div className="login-footer">
                    <p>Sistema de Gestión Escolar v1.0</p>
                    <p className="login-hint">
                        Usa tus credenciales registradas
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
