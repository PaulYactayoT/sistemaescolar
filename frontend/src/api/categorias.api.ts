import api from './axios';
import { Categoria } from '../types/Producto';

export const categoriasApi = {
    getAll: async (): Promise<Categoria[]> => {
        const response = await api.get<Categoria[]>('/categorias');
        return response.data;
    },
    create: async (categoria: Partial<Categoria>): Promise<Categoria> => {
        const response = await api.post<Categoria>('/categorias', categoria);
        return response.data;
    },
    update: async (id: number, categoria: Partial<Categoria>): Promise<Categoria> => {
        const response = await api.put<Categoria>(`/categorias/${id}`, categoria);
        return response.data;
    },
    delete: async (id: number): Promise<void> => {
        await api.delete(`/categorias/${id}`);
    }
};
