package com.escuela.sistema.controller;

import com.escuela.sistema.dto.NotaRequest;
import com.escuela.sistema.model.Nota;
import com.escuela.sistema.service.NotaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notas")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NotaController {

    private final NotaService notaService;

    @PostMapping
    @PreAuthorize("hasRole('DOCENTE')")
    public ResponseEntity<Nota> registrarNota(@RequestBody NotaRequest request) {
        return ResponseEntity.ok(notaService.registrarNota(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOCENTE')")
    public ResponseEntity<Nota> actualizarNota(@PathVariable Long id, @RequestBody NotaRequest request) {
        return ResponseEntity.ok(notaService.actualizarNota(id, request));
    }

    @GetMapping("/estudiante/{estudianteId}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<List<Nota>> obtenerPorEstudiante(@PathVariable Long estudianteId) {
        return ResponseEntity.ok(notaService.obtenerPorEstudiante(estudianteId));
    }

    @GetMapping("/estudiante/{estudianteId}/curso/{cursoId}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<List<Nota>> obtenerPorEstudianteYCurso(
            @PathVariable Long estudianteId,
            @PathVariable Long cursoId) {
        return ResponseEntity.ok(notaService.obtenerPorEstudianteYCurso(estudianteId, cursoId));
    }

    @GetMapping("/estudiante/{estudianteId}/periodo")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<List<Nota>> obtenerPorPeriodo(
            @PathVariable Long estudianteId,
            @RequestParam String periodo,
            @RequestParam Integer anio) {
        return ResponseEntity.ok(notaService.obtenerPorEstudiantePeriodo(estudianteId, periodo, anio));
    }
}
