package com.escuela.sistema.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AsistenciaRequest {
    private Long cursoId;
    private LocalDate fecha;
    private List<AsistenciaItem> asistencias;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class AsistenciaItem {
        private Long estudianteId;
        private String estado;
        private String observacion;
    }
}
