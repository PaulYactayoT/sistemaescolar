import React, { useState, useEffect } from 'react';
import { productosApi } from '../api/productos.api';
import Modal from '../components/Modal';
import { Plus, Pencil, Trash2, Search, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import { Producto, Categoria, Proveedor } from '../types/Producto';

const Productos = () => {
    const [products, setProducts] = useState<Producto[]>([]);
    const [categories, setCategories] = useState<Categoria[]>([]);
    const [providers, setProviders] = useState<Proveedor[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Producto | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        imagenUrl: '',
        codigoBarras: '',
        marca: '',
        categoria: '',
        proveedor: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [prodData, catData, provData] = await Promise.all([
                productosApi.getAll(),
                productosApi.getCategorias(),
                productosApi.getProveedores()
            ]);
            setProducts(prodData);
            setCategories(catData);
            setProviders(provData);
        } catch (error) {
            toast.error('Error al cargar datos');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (product: Producto | null = null) => {
        if (product) {
            setCurrentProduct(product);
            setFormData({
                nombre: product.nombre,
                descripcion: product.descripcion || '',
                precio: product.precio.toString(),
                stock: product.stock.toString(),
                imagenUrl: product.imagenUrl || '',
                codigoBarras: product.codigoBarras || '',
                marca: product.marca || '',
                categoria: product.categoria?.id.toString() || '',
                proveedor: product.proveedor?.id.toString() || ''
            });
        } else {
            setCurrentProduct(null);
            setFormData({
                nombre: '',
                descripcion: '',
                precio: '',
                stock: '',
                imagenUrl: '',
                codigoBarras: '',
                marca: '',
                categoria: '',
                proveedor: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload: Partial<Producto> = {
                nombre: formData.nombre,
                descripcion: formData.descripcion,
                precio: parseFloat(formData.precio),
                stock: parseInt(formData.stock),
                imagenUrl: formData.imagenUrl,
                codigoBarras: formData.codigoBarras || undefined,
                marca: formData.marca || undefined,
                categoria: formData.categoria ? { id: parseInt(formData.categoria), nombre: '' } : undefined,
                proveedor: formData.proveedor ? { id: parseInt(formData.proveedor), nombre: '', ruc: '' } : undefined
            };

            if (currentProduct) {
                await productosApi.update(currentProduct.id, payload);
                toast.success('Producto actualizado');
            } else {
                await productosApi.create(payload);
                toast.success('Producto creado');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error('Error al guardar producto');
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('¿Está seguro de eliminar este producto?')) return;
        try {
            await productosApi.delete(id);
            toast.success('Producto eliminado');
            fetchData();
        } catch (error) {
            toast.error('Error al eliminar producto');
        }
    };

    const filteredProducts = products.filter(p =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold mb-1">Gestión de Productos</h1>
                    <p className="text-secondary text-sm">Administra el inventario de la bodega</p>
                </div>
                <button className="btn-primary flex items-center gap-2" onClick={() => handleOpenModal()}>
                    <Plus size={20} /> Nuevo Producto
                </button>
            </div>

            <div className="card mb-6">
                <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2 w-full max-w-md">
                    <Search size={20} className="text-secondary" />
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        className="bg-transparent border-none p-0 focus:ring-0"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-container bg-secondary border border-border rounded-lg">
                {isLoading ? (
                    <div className="p-8 text-center text-secondary">Cargando productos...</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>Marca</th>
                                <th>Código</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Categoría</th>
                                <th>Proveedor</th>
                                <th className="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded bg-card flex items-center justify-center text-secondary">
                                                {product.imagenUrl ? <img src={product.imagenUrl} alt="" className="w-full h-full object-cover rounded" /> : <Package size={20} />}
                                            </div>
                                            <div className="font-medium">{product.nombre}</div>
                                        </div>
                                    </td>
                                    <td className="text-sm">{product.marca || '-'}</td>
                                    <td className="text-sm font-mono text-secondary">{product.codigoBarras || '-'}</td>
                                    <td className="font-medium text-success">S/ {product.precio.toFixed(2)}</td>
                                    <td>
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${product.stock < 10 ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                            {product.stock} un.
                                        </span>
                                    </td>
                                    <td className="text-sm">{product.categoria?.nombre || '-'}</td>
                                    <td className="text-sm">{product.proveedor?.nombre || '-'}</td>
                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 hover:bg-card rounded text-blue-400" onClick={() => handleOpenModal(product)}>
                                                <Pencil size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-card rounded text-red-400" onClick={() => handleDelete(product.id)}>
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
                title={currentProduct ? 'Editar Producto' : 'Nuevo Producto'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-secondary mb-1">Nombre *</label>
                            <input
                                type="text"
                                required
                                value={formData.nombre}
                                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-secondary mb-1">Código de Barras</label>
                            <input
                                type="text"
                                value={formData.codigoBarras}
                                onChange={(e) => setFormData({ ...formData, codigoBarras: e.target.value })}
                                placeholder="Ej: 7751234567890"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-secondary mb-1">Marca (opcional)</label>
                        <input
                            type="text"
                            value={formData.marca}
                            onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                            placeholder="Ej: Gloria, Alicorp, etc."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-secondary mb-1">Precio (S/)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={formData.precio}
                                onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-secondary mb-1">Stock</label>
                            <input
                                type="number"
                                required
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-secondary mb-1">Categoría</label>
                            <select
                                value={formData.categoria}
                                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                                className="w-full"
                            >
                                <option value="">Seleccionar...</option>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm text-secondary mb-1">Proveedor</label>
                            <select
                                value={formData.proveedor}
                                onChange={(e) => setFormData({ ...formData, proveedor: e.target.value })}
                                className="w-full"
                            >
                                <option value="">Seleccionar...</option>
                                {providers.map(p => (
                                    <option key={p.id} value={p.id}>{p.nombre}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-secondary mb-1">Descripción</label>
                        <textarea
                            rows={3}
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                        ></textarea>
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

export default Productos;
