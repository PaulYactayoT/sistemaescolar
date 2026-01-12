package com.escuela.sistema.controller;

import com.escuela.sistema.model.Estudiante;
import com.escuela.sistema.repository.EstudianteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/estudiantes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EstudianteController {

    private final EstudianteRepository estudianteRepository;

    @GetMapping("/aula/{aulaId}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<List<Estudiante>> obtenerPorAula(@PathVariable Long aulaId) {
        return ResponseEntity.ok(estudianteRepository.findByAulaId(aulaId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<Estudiante> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(estudianteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado")));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<List<Estudiante>> listarTodos() {
        return ResponseEntity.ok(estudianteRepository.findAll());
    }
}
