package com.escuela.sistema.controller;

import com.escuela.sistema.dto.JustificacionRequest;
import com.escuela.sistema.model.Justificacion;
import com.escuela.sistema.service.JustificacionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/justificaciones")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class JustificacionController {

    private final JustificacionService justificacionService;

    @PostMapping
    @PreAuthorize("hasRole('PADRE')")
    public ResponseEntity<Justificacion> crearJustificacion(@RequestBody JustificacionRequest request) {
        return ResponseEntity.ok(justificacionService.crearJustificacion(request));
    }

    @PatchMapping("/{id}/aprobar")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<Justificacion> aprobarJustificacion(@PathVariable Long id) {
        return ResponseEntity.ok(justificacionService.aprobarJustificacion(id));
    }

    @PatchMapping("/{id}/rechazar")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<Justificacion> rechazarJustificacion(@PathVariable Long id) {
        return ResponseEntity.ok(justificacionService.rechazarJustificacion(id));
    }

    @GetMapping("/estudiante/{estudianteId}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE')")
    public ResponseEntity<List<Justificacion>> obtenerPorEstudiante(@PathVariable Long estudianteId) {
        return ResponseEntity.ok(justificacionService.obtenerPorEstudiante(estudianteId));
    }

    @GetMapping("/pendientes")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<List<Justificacion>> obtenerPendientes() {
        return ResponseEntity.ok(justificacionService.obtenerPendientes());
    }
}
