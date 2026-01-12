import apiClient from './axios.config';
import { Justificacion, JustificacionRequest } from '../types/Notas';

export const justificacionesAPI = {
    crear: async (request: JustificacionRequest) => {
        const response = await apiClient.post<Justificacion>('/justificaciones', request);
        return response.data;
    },

    aprobar: async (id: number) => {
        const response = await apiClient.patch<Justificacion>(`/justificaciones/${id}/aprobar`);
        return response.data;
    },

    rechazar: async (id: number) => {
        const response = await apiClient.patch<Justificacion>(`/justificaciones/${id}/rechazar`);
        return response.data;
    },

    obtenerPorEstudiante: async (estudianteId: number) => {
        const response = await apiClient.get<Justificacion[]>(`/justificaciones/estudiante/${estudianteId}`);
        return response.data;
    },

    obtenerPendientes: async () => {
        const response = await apiClient.get<Justificacion[]>('/justificaciones/pendientes');
        return response.data;
    },
};
