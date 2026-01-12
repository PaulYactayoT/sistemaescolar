import { useState, useEffect } from 'react';
import { ventasApi } from '../api/ventas.api';
import { productosApi } from '../api/productos.api';
import { Search, ShoppingCart, Plus, Minus, Trash2, User, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../auth/AuthContext';
import { Producto } from '../types/Producto';
import { Cliente } from '../types/Venta';

interface CartItem {
    product: Producto;
    cantidad: number;
}

const Ventas = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<Producto[]>([]);
    const [clients, setClients] = useState<Cliente[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodData, cliData] = await Promise.all([
                    productosApi.getAll(),
                    ventasApi.getClientes().catch(() => [])
                ]);
                setProducts(prodData);
                setClients(cliData);
            } catch (error) {
                toast.error('Error al cargar datos');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const addToCart = (product: Producto) => {
        setCart(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                if (existing.cantidad >= product.stock) {
                    toast.error('No hay suficiente stock');
                    return prev;
                }
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }
            return [...prev, { product, cantidad: 1 }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCart(prev => prev.filter(item => item.product.id !== productId));
    };

    const updateQuantity = (productId: number, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.product.id === productId) {
                const newQuantity = item.cantidad + delta;
                if (newQuantity <= 0) return item;
                if (newQuantity > item.product.stock) {
                    toast.error('Stock insuficiente');
                    return item;
                }
                return { ...item, cantidad: newQuantity };
            }
            return item;
        }));
    };

    const calculateTotal = () => {
        return cart.reduce((sum, item) => sum + (item.product.precio * item.cantidad), 0);
    };

    const handleCheckout = async () => {
        if (cart.length === 0) {
            toast.error('El carrito está vacío');
            return;
        }

        const payload = {
            cliente: selectedClient ? { id: parseInt(selectedClient), nombre: '', apellido: '' } : null,
            usuario: user ? { id: user.id, username: '', rol: 'CAJERO' as 'CAJERO' } : undefined,
            detalles: cart.map(item => ({
                producto: { id: item.product.id, nombre: '', precio: 0, stock: 0 },
                cantidad: item.cantidad,
                precioUnitario: item.product.precio
            }))
        };

        try {
            await ventasApi.create(payload as any); // Type assertion for partial nested objects
            toast.success('Venta registrada con éxito');
            setCart([]);
            setSelectedClient('');
            const prodData = await productosApi.getAll();
            setProducts(prodData);
        } catch (error) {
            toast.error('Error al procesar la venta');
        }
    };

    const filteredProducts = products.filter(p =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div>Cargando...</div>;

    return (
        <div className="flex gap-6 h-[calc(100vh-4rem)]">
            <div className="flex-1 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Punto de Venta</h1>
                    <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2 w-64">
                        <Search size={20} className="text-secondary" />
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            className="bg-transparent border-none p-0 focus:ring-0 w-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto pr-2">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="card p-4 flex flex-col gap-2 transition-transform hover:-translate-y-1 cursor-pointer" onClick={() => addToCart(product)}>
                            <div className="aspect-video bg-bg-primary rounded-lg flex items-center justify-center text-secondary mb-2">
                                {product.imagenUrl ? <img src={product.imagenUrl} className="w-full h-full object-cover rounded" alt={product.nombre} /> : <Package size={32} />}
                            </div>
                            <div className="font-bold truncate">{product.nombre}</div>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="text-accent font-bold">S/ {product.precio.toFixed(2)}</span>
                                <span className="text-xs text-secondary">Stock: {product.stock}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-96 bg-bg-secondary border border-border rounded-lg flex flex-col h-full shadow-lg">
                <div className="p-4 border-b border-border bg-card rounded-t-lg">
                    <h2 className="flex items-center gap-2 font-bold text-lg"><ShoppingCart /> Carrito de Venta</h2>
                </div>

                <div className="p-4 border-b border-border">
                    <label className="block text-sm text-secondary mb-1">Cliente</label>
                    <div className="flex gap-2">
                        <select
                            className="w-full"
                            value={selectedClient}
                            onChange={(e) => setSelectedClient(e.target.value)}
                        >
                            <option value="">Cliente Casual / General</option>
                            {clients.map(c => (
                                <option key={c.id} value={c.id}>{c.nombre} {c.apellido}</option>
                            ))}
                        </select>
                        <button className="btn-secondary p-2"><User size={20} /></button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                    {cart.map(item => (
                        <div key={item.product.id} className="flex gap-3 bg-bg-primary p-3 rounded-lg border border-border">
                            <div className="flex-1">
                                <div className="font-medium text-sm line-clamp-1">{item.product.nombre}</div>
                                <div className="text-accent text-sm font-bold">S/ {item.product.precio.toFixed(2)}</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center border border-border rounded">
                                    <button className="p-1 hover:bg-card" onClick={() => updateQuantity(item.product.id, -1)}><Minus size={14} /></button>
                                    <span className="px-2 text-sm font-medium">{item.cantidad}</span>
                                    <button className="p-1 hover:bg-card" onClick={() => updateQuantity(item.product.id, 1)}><Plus size={14} /></button>
                                </div>
                                <button className="text-danger p-1 hover:bg-card rounded" onClick={() => removeFromCart(item.product.id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-border bg-card rounded-b-lg">
                    <div className="flex justify-between items-center mb-4 text-xl font-bold">
                        <span>Total</span>
                        <span>S/ {calculateTotal().toFixed(2)}</span>
                    </div>
                    <button
                        className="btn-primary w-full py-3 text-lg"
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                    >
                        Confirmar Venta
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Ventas;
