package com.escuela.sistema.service;

import com.escuela.sistema.dto.NotaRequest;
import com.escuela.sistema.model.Curso;
import com.escuela.sistema.model.Estudiante;
import com.escuela.sistema.model.Nota;
import com.escuela.sistema.model.Usuario;
import com.escuela.sistema.repository.CursoRepository;
import com.escuela.sistema.repository.EstudianteRepository;
import com.escuela.sistema.repository.NotaRepository;
import com.escuela.sistema.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotaService {

    private final NotaRepository notaRepository;
    private final EstudianteRepository estudianteRepository;
    private final CursoRepository cursoRepository;
    private final UsuarioRepository usuarioRepository;

    @Transactional
    public Nota registrarNota(NotaRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Estudiante estudiante = estudianteRepository.findById(request.getEstudianteId())
                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));

        Curso curso = cursoRepository.findById(request.getCursoId())
                .orElseThrow(() -> new RuntimeException("Curso no encontrado"));

        Nota nota = new Nota();
        nota.setEstudiante(estudiante);
        nota.setCurso(curso);
        nota.setTipoEvaluacion(request.getTipoEvaluacion());
        nota.setNota(request.getNota());
        nota.setPeso(request.getPeso());
        nota.setPeriodo(request.getPeriodo());
        nota.setAnio(request.getAnio());
        nota.setFechaEvaluacion(request.getFechaEvaluacion());
        nota.setRegistradoPor(usuario);

        return notaRepository.save(nota);
    }

    @Transactional
    public Nota actualizarNota(Long id, NotaRequest request) {
        Nota nota = notaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota no encontrada"));

        nota.setNota(request.getNota());
        nota.setPeso(request.getPeso());
        nota.setTipoEvaluacion(request.getTipoEvaluacion());
        nota.setFechaEvaluacion(request.getFechaEvaluacion());

        return notaRepository.save(nota);
    }

    public List<Nota> obtenerPorEstudiante(Long estudianteId) {
        return notaRepository.findByEstudianteId(estudianteId);
    }

    public List<Nota> obtenerPorEstudianteYCurso(Long estudianteId, Long cursoId) {
        return notaRepository.findByEstudianteIdAndCursoId(estudianteId, cursoId);
    }

    public List<Nota> obtenerPorEstudiantePeriodo(Long estudianteId, String periodo, Integer anio) {
        return notaRepository.findByEstudianteIdAndPeriodoAndAnio(estudianteId, periodo, anio);
    }
}
