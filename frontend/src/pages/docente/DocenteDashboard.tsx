import { ClipboardList, BookOpen, GraduationCap, Calendar } from 'lucide-react';

const DocenteDashboard = () => {
    const courses = [
        { id: 1, name: 'Matemáticas 4to A', students: 30, time: '08:00 AM' },
        { id: 2, name: 'Física 5to B', students: 25, time: '10:30 AM' },
    ];

    return (
        <div className="docente-dashboard animate-fade-in">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Panel de Docente</h1>
                <p className="text-gray-400">Gestiona tus clases, notas y asistencias.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl flex items-center gap-4">
                    <div className="p-4 bg-blue-500/10 rounded-xl text-blue-500">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <div className="text-gray-400 text-sm">Mis Cursos</div>
                        <div className="text-2xl font-bold text-white">4</div>
                    </div>
                </div>
                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl flex items-center gap-4">
                    <div className="p-4 bg-green-500/10 rounded-xl text-green-500">
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <div className="text-gray-400 text-sm">Total Estudiantes</div>
                        <div className="text-2xl font-bold text-white">120</div>
                    </div>
                </div>
                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl flex items-center gap-4">
                    <div className="p-4 bg-orange-500/10 rounded-xl text-orange-500">
                        <ClipboardList size={24} />
                    </div>
                    <div>
                        <div className="text-gray-400 text-sm">Notas Pendientes</div>
                        <div className="text-2xl font-bold text-white">12</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Próximas Clases</h3>
                        <Calendar size={20} className="text-gray-500" />
                    </div>
                    <div className="space-y-4">
                        {courses.map(course => (
                            <div key={course.id} className="p-4 bg-white/5 rounded-xl flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-white">{course.name}</div>
                                    <div className="text-sm text-gray-400">{course.students} estudiantes</div>
                                </div>
                                <div className="text-accent font-mono">{course.time}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card p-6 bg-[#1a1a1a] border border-white/5 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-6">Acciones</h3>
                    <div className="space-y-3">
                        <button className="w-full p-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-colors">
                            Pasar Asistencia
                        </button>
                        <button className="w-full p-3 bg-white/5 border border-white/5 text-white rounded-lg hover:bg-white/10 transition-colors">
                            Subir Notas
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DocenteDashboard;
