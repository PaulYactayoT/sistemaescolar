import React, { useState, useEffect } from 'react';
import { proveedoresApi } from '../api/proveedores.api';
import Modal from '../components/Modal';
import { Plus, Pencil, Trash2, Search, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { Proveedor } from '../types/Producto';

const Proveedores = () => {
    const [proveedores, setProveedores] = useState<Proveedor[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProveedor, setCurrentProveedor] = useState<Proveedor | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        nombre: '',
        ruc: '',
        direccion: '',
        telefono: '',
        email: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await proveedoresApi.getAll();
            setProveedores(data);
        } catch (error) {
            toast.error('Error al cargar proveedores');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (proveedor: Proveedor | null = null) => {
        if (proveedor) {
            setCurrentProveedor(proveedor);
            setFormData({
                nombre: proveedor.nombre,
                ruc: proveedor.ruc,
                direccion: proveedor.direccion || '',
                telefono: proveedor.telefono || '',
                email: proveedor.email || ''
            });
        } else {
            setCurrentProveedor(null);
            setFormData({
                nombre: '',
                ruc: '',
                direccion: '',
                telefono: '',
                email: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (currentProveedor) {
                await proveedoresApi.update(currentProveedor.id, formData);
                toast.success('Proveedor actualizado');
            } else {
                await proveedoresApi.create(formData);
                toast.success('Proveedor creado');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error('Error al guardar proveedor');
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('¿Está seguro de eliminar este proveedor?')) return;
        try {
            await proveedoresApi.delete(id);
            toast.success('Proveedor eliminado');
            fetchData();
        } catch (error) {
            toast.error('Error al eliminar proveedor');
        }
    };

    const filtered = proveedores.filter(p =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.ruc.includes(searchTerm)
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold mb-1">Gestión de Proveedores</h1>
                    <p className="text-secondary text-sm">Administra los proveedores de la bodega</p>
                </div>
                <button className="btn-primary flex items-center gap-2" onClick={() => handleOpenModal()}>
                    <Plus size={20} /> Nuevo Proveedor
                </button>
            </div>

            <div className="card mb-6">
                <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2 w-full max-w-md">
                    <Search size={20} className="text-secondary" />
                    <input
                        type="text"
                        placeholder="Buscar proveedores..."
                        className="bg-transparent border-none p-0 focus:ring-0"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-container bg-secondary border border-border rounded-lg">
                {isLoading ? (
                    <div className="p-8 text-center text-secondary">Cargando...</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>RUC</th>
                                <th>Dirección</th>
                                <th>Contacto</th>
                                <th className="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(prov => (
                                <tr key={prov.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded bg-card flex items-center justify-center text-secondary">
                                                <Truck size={20} />
                                            </div>
                                            <div className="font-medium">{prov.nombre}</div>
                                        </div>
                                    </td>
                                    <td>{prov.ruc}</td>
                                    <td className="text-sm">{prov.direccion || '-'}</td>
                                    <td className="text-sm">
                                        <div>{prov.telefono}</div>
                                        <div className="text-xs text-secondary">{prov.email}</div>
                                    </td>
                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 hover:bg-card rounded text-blue-400" onClick={() => handleOpenModal(prov)}>
                                                <Pencil size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-card rounded text-red-400" onClick={() => handleDelete(prov.id)}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentProveedor ? 'Editar Proveedor' : 'Nuevo Proveedor'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm text-secondary mb-1">Nombre</label>
                        <input
                            type="text"
                            required
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-secondary mb-1">RUC</label>
                        <input
                            type="text"
                            required
                            value={formData.ruc}
                            onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-secondary mb-1">Dirección</label>
                        <input
                            type="text"
                            value={formData.direccion}
                            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-secondary mb-1">Teléfono</label>
                            <input
                                type="text"
                                value={formData.telefono}
                                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-secondary mb-1">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancel</button>
                        <button type="submit" className="btn-primary">Guardar</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Proveedores;
