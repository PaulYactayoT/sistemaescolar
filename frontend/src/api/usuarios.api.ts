import apiClient from './axios.config';
import { Usuario } from '../types/User';

export interface UsuarioRequest {
    username: string;
    password?: string;
    nombre: string;
    apellido: string;
    dni?: string;
    telefono?: string;
    direccion?: string;
    rol: string;
}

export const usuariosAPI = {
    crear: async (request: UsuarioRequest) => {
        const response = await apiClient.post<Usuario>('/usuarios', request);
        return response.data;
    },

    actualizar: async (id: number, request: Partial<UsuarioRequest>) => {
        const response = await apiClient.put<Usuario>(`/usuarios/${id}`, request);
        return response.data;
    },

    inactivar: async (id: number) => {
        await apiClient.patch(`/usuarios/${id}/inactivar`);
    },

    listarTodos: async () => {
        const response = await apiClient.get<Usuario[]>('/usuarios');
        return response.data;
    },

    listarActivos: async () => {
        const response = await apiClient.get<Usuario[]>('/usuarios/activos');
        return response.data;
    },

    obtenerPorId: async (id: number) => {
        const response = await apiClient.get<Usuario>(`/usuarios/${id}`);
        return response.data;
    },
};
