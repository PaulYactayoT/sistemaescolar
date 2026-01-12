import { Users, BookOpen, UserCheck, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Estudiantes', value: '450', icon: <Users className="text-blue-500" />, color: 'bg-blue-500/10' },
        { label: 'Docentes Activos', value: '32', icon: <UserCheck className="text-green-500" />, color: 'bg-green-500/10' },
        { label: 'Cursos Abiertos', value: '24', icon: <BookOpen className="text-purple-500" />, color: 'bg-purple-500/10' },
        { label: 'Alertas Sistema', value: '0', icon: <ShieldAlert className="text-red-500" />, color: 'bg-red-500/10' },
    ];

    return (
        <div className="admin-dashboard animate-fade-in">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Panel de Administración</h1>
                <p className="text-gray-400">Resumen general del estado del sistema escolar.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl hover:border-white/20 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.color}`}>
                                {stat.icon}
                            </div>
                        </div>
                        <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                        <div className="text-3xl font-bold text-white mt-1">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-4">Usuarios Recientes</h3>
                    <div className="space-y-4">
                        <p className="text-gray-500 text-center py-8">No hay registros recientes para mostrar.</p>
                    </div>
                </div>

                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-4">Acciones Rápidas</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-4 bg-white/5 border border-white/5 rounded-xl text-white hover:bg-white/10 transition-colors flex flex-col items-center gap-2">
                            <Users size={24} />
                            <span>Crear Usuario</span>
                        </button>
                        <button className="p-4 bg-white/5 border border-white/5 rounded-xl text-white hover:bg-white/10 transition-colors flex flex-col items-center gap-2">
                            <BookOpen size={24} />
                            <span>Nuevo Curso</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
