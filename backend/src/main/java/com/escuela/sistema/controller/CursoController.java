package com.escuela.sistema.controller;

import com.escuela.sistema.model.Curso;
import com.escuela.sistema.repository.CursoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cursos")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CursoController {

    private final CursoRepository cursoRepository;

    @GetMapping
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<List<Curso>> listarTodos() {
        return ResponseEntity.ok(cursoRepository.findAll());
    }

    @GetMapping("/activos")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR')")
    public ResponseEntity<List<Curso>> listarActivos() {
        return ResponseEntity.ok(cursoRepository.findByActivoTrue());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('DOCENTE', 'ADMINISTRADOR', 'PADRE', 'ESTUDIANTE')")
    public ResponseEntity<Curso> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(cursoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Curso no encontrado")));
    }
}
