export interface Estudiante {
    id: number;
    codigoEstudiante: string;
    fechaNacimiento?: string;
    genero?: string;
    activo: boolean;
}

export interface Asistencia {
    id: number;
    fecha: string;
    estado: 'PRESENTE' | 'AUSENTE' | 'TARDANZA';
    observacion?: string;
}

export interface AsistenciaRequest {
    cursoId: number;
    fecha: string;
    asistencias: AsistenciaItem[];
}

export interface AsistenciaItem {
    estudianteId: number;
    estado: string;
    observacion?: string;
}
