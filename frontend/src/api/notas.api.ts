import apiClient from './axios.config';
import { Nota, NotaRequest } from '../types/Notas';

export const notasAPI = {
    registrar: async (request: NotaRequest) => {
        const response = await apiClient.post<Nota>('/notas', request);
        return response.data;
    },

    actualizar: async (id: number, request: NotaRequest) => {
        const response = await apiClient.put<Nota>(`/notas/${id}`, request);
        return response.data;
    },

    obtenerPorEstudiante: async (estudianteId: number) => {
        const response = await apiClient.get<Nota[]>(`/notas/estudiante/${estudianteId}`);
        return response.data;
    },

    obtenerPorEstudianteYCurso: async (estudianteId: number, cursoId: number) => {
        const response = await apiClient.get<Nota[]>(`/notas/estudiante/${estudianteId}/curso/${cursoId}`);
        return response.data;
    },

    obtenerPorPeriodo: async (estudianteId: number, periodo: string, anio: number) => {
        const response = await apiClient.get<Nota[]>(
            `/notas/estudiante/${estudianteId}/periodo?periodo=${periodo}&anio=${anio}`
        );
        return response.data;
    },
};
