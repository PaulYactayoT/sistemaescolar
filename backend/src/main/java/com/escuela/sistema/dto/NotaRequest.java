package com.escuela.sistema.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NotaRequest {
    private Long estudianteId;
    private Long cursoId;
    private String tipoEvaluacion;
    private BigDecimal nota;
    private BigDecimal peso;
    private String periodo;
    private Integer anio;
    private LocalDate fechaEvaluacion;
}
