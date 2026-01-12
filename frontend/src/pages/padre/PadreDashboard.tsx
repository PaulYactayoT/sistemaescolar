import { UserCheck, MessageSquare, Bell } from 'lucide-react';

const PadreDashboard = () => {
    const hijos = [
        { id: 1, name: 'Carlos Pérez', grade: '4to Primaria', average: '18.5', attendance: '95%' },
        { id: 2, name: 'Ana Pérez', grade: '2do Primaria', average: '19.2', attendance: '98%' },
    ];

    return (
        <div className="padre-dashboard animate-fade-in">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Mi Familia</h1>
                    <p className="text-gray-400">Seguimiento académico de tus hijos.</p>
                </div>
                <div className="flex gap-3">
                    <button className="p-3 bg-white/5 border border-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <Bell size={20} />
                    </button>
                    <button className="p-3 bg-white/5 border border-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <MessageSquare size={20} />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {hijos.map(hijo => (
                    <div key={hijo.id} className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                                    <UserCheck size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{hijo.name}</h3>
                                    <p className="text-gray-400 text-sm">{hijo.grade}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold">ACTIVO</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 bg-white/5 rounded-xl">
                                <div className="text-gray-500 text-xs mb-1 uppercase tracking-wider">Promedio</div>
                                <div className="text-2xl font-bold text-white">{hijo.average}</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl">
                                <div className="text-gray-500 text-xs mb-1 uppercase tracking-wider">Asistencia</div>
                                <div className="text-2xl font-bold text-white">{hijo.attendance}</div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 p-2 bg-accent text-white rounded-lg text-sm font-bold hover:bg-accent/90 transition-colors">
                                Ver Notas
                            </button>
                            <button className="flex-1 p-2 bg-white/5 border border-white/5 text-white rounded-lg text-sm hover:bg-white/10 transition-colors">
                                Asistencia
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-4">Comunicaciones Recientes</h3>
                <p className="text-gray-500 italic text-center py-4">No hay mensajes nuevos del colegio.</p>
            </div>
        </div>
    );
};

export default PadreDashboard;
