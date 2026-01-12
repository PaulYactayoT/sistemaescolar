package com.escuela.sistema.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JustificacionRequest {
    private Long asistenciaId;
    private Long estudianteId;
    private String motivo;
    private String documentoAdjunto;
}
