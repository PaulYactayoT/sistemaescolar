import api from './axios';
import { Proveedor } from '../types/Producto';

export const proveedoresApi = {
    getAll: async () => {
        const response = await api.get<Proveedor[]>('/proveedores');
        return response.data;
    },
    create: async (proveedor: Partial<Proveedor>) => {
        const response = await api.post<Proveedor>('/proveedores', proveedor);
        return response.data;
    },
    update: async (id: number, proveedor: Partial<Proveedor>) => {
        const response = await api.put<Proveedor>(`/proveedores/${id}`, proveedor);
        return response.data;
    },
    delete: async (id: number) => {
        await api.delete(`/proveedores/${id}`);
    }
};
