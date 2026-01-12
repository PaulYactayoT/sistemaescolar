import api from './axios';
import { Producto, Categoria, Proveedor } from '../types/Producto';

export const productosApi = {
    getAll: async () => {
        const response = await api.get<Producto[]>('/productos');
        return response.data;
    },
    getById: async (id: number) => {
        const response = await api.get<Producto>(`/productos/${id}`);
        return response.data;
    },
    create: async (producto: Partial<Producto>) => {
        const response = await api.post<Producto>('/productos', producto);
        return response.data;
    },
    update: async (id: number, producto: Partial<Producto>) => {
        const response = await api.put<Producto>(`/productos/${id}`, producto);
        return response.data;
    },
    delete: async (id: number) => {
        await api.delete(`/productos/${id}`);
    },

    // Auxiliares
    getCategorias: async () => {
        const response = await api.get<Categoria[]>('/categorias');
        return response.data;
    },
    getProveedores: async () => {
        const response = await api.get<Proveedor[]>('/proveedores');
        return response.data;
    }
};
