import apiClient from './axios.config';
import { Curso } from '../types/Notas';
import { Estudiante } from '../types/Estudiante';

export const cursosAPI = {
    listarTodos: async () => {
        const response = await apiClient.get<Curso[]>('/cursos');
        return response.data;
    },

    listarActivos: async () => {
        const response = await apiClient.get<Curso[]>('/cursos/activos');
        return response.data;
    },

    obtenerPorId: async (id: number) => {
        const response = await apiClient.get<Curso>(`/cursos/${id}`);
        return response.data;
    },
};

export const estudiantesAPI = {
    obtenerPorAula: async (aulaId: number) => {
        const response = await apiClient.get<Estudiante[]>(`/estudiantes/aula/${aulaId}`);
        return response.data;
    },

    obtenerPorId: async (id: number) => {
        const response = await apiClient.get<Estudiante>(`/estudiantes/${id}`);
        return response.data;
    },

    listarTodos: async () => {
        const response = await apiClient.get<Estudiante[]>('/estudiantes');
        return response.data;
    },
};
