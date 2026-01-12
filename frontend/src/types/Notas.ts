export interface Nota {
    id: number;
    tipoEvaluacion: string;
    nota: number;
    peso?: number;
    periodo: string;
    anio: number;
    fechaEvaluacion?: string;
}

export interface NotaRequest {
    estudianteId: number;
    cursoId: number;
    tipoEvaluacion: string;
    nota: number;
    peso?: number;
    periodo: string;
    anio: number;
    fechaEvaluacion?: string;
}

export interface Justificacion {
    id: number;
    motivo: string;
    documentoAdjunto?: string;
    estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';
    fechaPresentacion: string;
    fechaRevision?: string;
}

export interface JustificacionRequest {
    asistenciaId: number;
    estudianteId: number;
    motivo: string;
    documentoAdjunto?: string;
}

export interface Curso {
    id: number;
    nombre: string;
    codigo: string;
    descripcion?: string;
    creditos?: number;
    activo: boolean;
}
