package com.escuela.sistema.controller;

import com.escuela.sistema.dto.AsistenciaRequest;
import com.escuela.sistema.model.Asistencia;
import com.escuela.sistema.service.AsistenciaService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/asistencias")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AsistenciaController {

    private final AsistenciaService asistenciaService;

    @PostMapping("/registrar")
    @PreAuthorize("hasRole('DOCENTE')")
    public ResponseEntity<List<Asistencia>> registrarAsistencias(@RequestBody AsistenciaRequest request) {
        return ResponseEntity.ok(asistenciaService.registrarAsistencias(request));
    }

    @GetMapping("/estudiante/{estudianteId}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<List<Asistencia>> obtenerPorEstudiante(@PathVariable Long estudianteId) {
        return ResponseEntity.ok(asistenciaService.obtenerPorEstudiante(estudianteId));
    }

    @GetMapping("/curso/{cursoId}/fecha/{fecha}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<List<Asistencia>> obtenerPorCursoYFecha(
            @PathVariable Long cursoId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return ResponseEntity.ok(asistenciaService.obtenerPorCursoYFecha(cursoId, fecha));
    }

    @GetMapping("/estudiante/{estudianteId}/rango")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<List<Asistencia>> obtenerPorRango(
            @PathVariable Long estudianteId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaInicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaFin) {
        return ResponseEntity.ok(asistenciaService.obtenerPorRangoFechas(estudianteId, fechaInicio, fechaFin));
    }
}
