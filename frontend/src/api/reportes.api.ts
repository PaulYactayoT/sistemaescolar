import api from './axios';
import { Producto } from '../types/Producto';

export interface DashboardStats {
    totalVentasHoy: number;
    totalProductos: number;
    productosBajoStock: number;
    totalCategorias: number;
    productosVendidosHoy: number;
    categoriasVendidasHoy: number;
}

export const reportesApi = {
    getStats: async () => {
        const response = await api.get<DashboardStats>('/reportes/stats');
        return response.data;
    },
    getStockBajo: async () => {
        const response = await api.get<Producto[]>('/reportes/stock-bajo');
        return response.data;
    }
};
