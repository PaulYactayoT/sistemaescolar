import React, { useState, useEffect } from 'react';
import { categoriasApi } from '../api/categorias.api';
import Modal from '../components/Modal';
import { Plus, Pencil, Trash2, Search, FolderTree } from 'lucide-react';
import toast from 'react-hot-toast';
import { Categoria } from '../types/Producto';

const Categorias = () => {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCategoria, setCurrentCategoria] = useState<Categoria | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await categoriasApi.getAll();
            setCategorias(data);
        } catch (error) {
            toast.error('Error al cargar categorías');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (categoria: Categoria | null = null) => {
        if (categoria) {
            setCurrentCategoria(categoria);
            setFormData({
                nombre: categoria.nombre,
                descripcion: categoria.descripcion || ''
            });
        } else {
            setCurrentCategoria(null);
            setFormData({
                nombre: '',
                descripcion: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (currentCategoria) {
                await categoriasApi.update(currentCategoria.id, formData);
                toast.success('Categoría actualizada');
            } else {
                await categoriasApi.create(formData);
                toast.success('Categoría creada');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error('Error al guardar categoría');
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('¿Está seguro de eliminar esta categoría?')) return;
        try {
            await categoriasApi.delete(id);
            toast.success('Categoría eliminada');
            fetchData();
        } catch (error) {
            toast.error('Error al eliminar. Puede que tenga productos asociados.');
        }
    };

    const filtered = categorias.filter(c =>
        c.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold mb-1">Gestión de Categorías</h1>
                    <p className="text-secondary text-sm">Organiza los productos por categorías</p>
                </div>
                <button className="btn-primary flex items-center gap-2" onClick={() => handleOpenModal()}>
                    <Plus size={20} /> Nueva Categoría
                </button>
            </div>

            <div className="card mb-6">
                <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2 w-full max-w-md">
                    <Search size={20} className="text-secondary" />
                    <input
                        type="text"
                        placeholder="Buscar categorías..."
                        className="bg-transparent border-none p-0 focus:ring-0"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {isLoading ? (
                    <div className="col-span-full text-center text-secondary p-8">Cargando...</div>
                ) : filtered.length === 0 ? (
                    <div className="col-span-full text-center text-secondary p-8">No hay categorías</div>
                ) : (
                    filtered.map(cat => (
                        <div key={cat.id} className="card p-4 flex flex-col gap-2 hover:border-accent transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                                    <FolderTree size={24} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold">{cat.nombre}</h3>
                                    <p className="text-sm text-secondary line-clamp-1">{cat.descripcion || 'Sin descripción'}</p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-border">
                                <button className="p-2 hover:bg-card rounded text-blue-400" onClick={() => handleOpenModal(cat)}>
                                    <Pencil size={18} />
                                </button>
                                <button className="p-2 hover:bg-card rounded text-red-400" onClick={() => handleDelete(cat.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentCategoria ? 'Editar Categoría' : 'Nueva Categoría'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm text-secondary mb-1">Nombre</label>
                        <input
                            type="text"
                            required
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            placeholder="Ej: Abarrotes, Bebidas, Limpieza..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-secondary mb-1">Descripción</label>
                        <textarea
                            rows={3}
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                            placeholder="Descripción opcional de la categoría"
                        ></textarea>
                    </div>

                    <div className="flex justify-end gap-3 mt-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancelar</button>
                        <button type="submit" className="btn-primary">Guardar</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Categorias;
