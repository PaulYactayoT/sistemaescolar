import api from './axios';
import { Venta, Cliente } from '../types/Venta';

export const ventasApi = {
    create: async (venta: Partial<Venta>) => {
        const response = await api.post<Venta>('/ventas', venta);
        return response.data;
    },
    getAll: async () => {
        const response = await api.get<Venta[]>('/ventas');
        return response.data;
    },
    getClientes: async () => {
        const response = await api.get<Cliente[]>('/clientes');
        return response.data;
    }
};
