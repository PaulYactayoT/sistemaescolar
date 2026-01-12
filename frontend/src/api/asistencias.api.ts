import apiClient from './axios.config';
import { Asistencia, AsistenciaRequest } from '../types/Estudiante';

export const asistenciasAPI = {
    registrar: async (request: AsistenciaRequest) => {
        const response = await apiClient.post<Asistencia[]>('/asistencias/registrar', request);
        return response.data;
    },

    obtenerPorEstudiante: async (estudianteId: number) => {
        const response = await apiClient.get<Asistencia[]>(`/asistencias/estudiante/${estudianteId}`);
        return response.data;
    },

    obtenerPorCursoYFecha: async (cursoId: number, fecha: string) => {
        const response = await apiClient.get<Asistencia[]>(`/asistencias/curso/${cursoId}/fecha/${fecha}`);
        return response.data;
    },

    obtenerPorRango: async (estudianteId: number, fechaInicio: string, fechaFin: string) => {
        const response = await apiClient.get<Asistencia[]>(
            `/asistencias/estudiante/${estudianteId}/rango?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`
        );
        return response.data;
    },
};
