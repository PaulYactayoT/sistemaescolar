import { useState, useEffect } from 'react';
import { useAuth } from '../auth/AuthContext';
import { reportesApi, DashboardStats } from '../api/reportes.api';
import { Producto } from '../types/Producto';
import { Package, AlertTriangle, TrendingUp, Tags, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [lowStockProducts, setLowStockProducts] = useState<Producto[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [statsData, stockData] = await Promise.all([
                reportesApi.getStats(),
                reportesApi.getStockBajo()
            ]);
            setStats(statsData);
            setLowStockProducts(stockData);
        } catch (error) {
            toast.error('Error al cargar datos del dashboard');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center text-secondary">Cargando panel...</div>;
    }

    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-secondary">Bienvenido de nuevo, <span className="text-accent font-medium">{user?.username}</span>. Aquí tienes el resumen de hoy.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="card p-6 border-l-4 border-accent">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-accent/10 rounded-lg text-accent">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Ventas de Hoy</div>
                    <div className="text-2xl font-bold mt-1">S/ {stats?.totalVentasHoy.toFixed(2) || '0.00'}</div>
                </div>

                <div className="card p-6 border-l-4 border-success">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-success/10 rounded-lg text-success">
                            <ShoppingBag size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Productos Vendidos (Hoy)</div>
                    <div className="text-2xl font-bold mt-1">{stats?.productosVendidosHoy || 0} un.</div>
                </div>

                <div className="card p-6 border-l-4 border-blue-500 text-blue-500">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-500/10 rounded-lg">
                            <Tags size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Categorías Vendidas (Hoy)</div>
                    <div className="text-2xl font-bold mt-1 text-white">{stats?.categoriasVendidasHoy || 0} registradas</div>
                </div>

                <div className="card p-6 border-l-4 border-danger">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-danger/10 rounded-lg text-danger">
                            <AlertTriangle size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Bajo Stock</div>
                    <div className="text-2xl font-bold mt-1">{stats?.productosBajoStock || 0} productos</div>
                </div>

                <div className="card p-6 border-l-4 border-gray-500">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-gray-500/10 rounded-lg text-gray-500">
                            <Package size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Total Inventario</div>
                    <div className="text-2xl font-bold mt-1">{stats?.totalProductos || 0} productos</div>
                </div>

                <div className="card p-6 border-l-4 border-indigo-500">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-500">
                            <Tags size={24} />
                        </div>
                    </div>
                    <div className="text-sm text-secondary font-medium">Total Categorías</div>
                    <div className="text-2xl font-bold mt-1">{stats?.totalCategorias || 0} registradas</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card">
                    <div className="flex items-center gap-2 p-4 border-b border-border">
                        <AlertTriangle className="text-danger" size={20} />
                        <h3 className="font-bold">Alertas de Stock Bajo</h3>
                    </div>
                    <div className="p-0">
                        {lowStockProducts.length === 0 ? (
                            <div className="p-8 text-center text-secondary italic">No hay alertas de stock en este momento.</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-bg-secondary">
                                        <tr>
                                            <th className="text-left p-4 text-xs font-semibold text-secondary uppercase tracking-wider">Producto</th>
                                            <th className="text-left p-4 text-xs font-semibold text-secondary uppercase tracking-wider">Precio</th>
                                            <th className="text-center p-4 text-xs font-semibold text-secondary uppercase tracking-wider">Stock Actual</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {lowStockProducts.map(product => (
                                            <tr key={product.id} className="hover:bg-bg-secondary/50">
                                                <td className="p-4">
                                                    <div className="font-medium">{product.nombre}</div>
                                                    <div className="text-xs text-secondary">{product.marca}</div>
                                                </td>
                                                <td className="p-4">S/ {product.precio.toFixed(2)}</td>
                                                <td className="p-4 text-center">
                                                    <span className="px-3 py-1 bg-danger/10 text-danger rounded-full text-xs font-bold font-mono">
                                                        {product.stock}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <div className="card flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-accent/5 to-transparent">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-4">
                        <ShoppingBag size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Acceso Rápido</h3>
                    <p className="text-sm text-secondary mb-6">Realiza una nueva venta rápidamente desde aquí.</p>
                    <a href="/ventas" className="btn-primary w-full flex items-center justify-center gap-2">
                        Ir a Punto de Venta
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
