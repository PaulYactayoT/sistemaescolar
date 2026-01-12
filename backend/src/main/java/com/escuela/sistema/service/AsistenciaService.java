package com.escuela.sistema.service;

import com.escuela.sistema.dto.AsistenciaRequest;
import com.escuela.sistema.model.Asistencia;
import com.escuela.sistema.model.Curso;
import com.escuela.sistema.model.Estudiante;
import com.escuela.sistema.model.Usuario;
import com.escuela.sistema.repository.AsistenciaRepository;
import com.escuela.sistema.repository.CursoRepository;
import com.escuela.sistema.repository.EstudianteRepository;
import com.escuela.sistema.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AsistenciaService {

    private final AsistenciaRepository asistenciaRepository;
    private final EstudianteRepository estudianteRepository;
    private final CursoRepository cursoRepository;
    private final UsuarioRepository usuarioRepository;

    @Transactional
    public List<Asistencia> registrarAsistencias(AsistenciaRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Curso curso = cursoRepository.findById(request.getCursoId())
                .orElseThrow(() -> new RuntimeException("Curso no encontrado"));

        return request.getAsistencias().stream().map(item -> {
            Estudiante estudiante = estudianteRepository.findById(item.getEstudianteId())
                    .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));

            // Check if already exists
            Asistencia asistenciaExistente = asistenciaRepository
                    .findByEstudianteIdAndCursoIdAndFecha(item.getEstudianteId(), request.getCursoId(),
                            request.getFecha())
                    .orElse(null);

            Asistencia asistencia;
            if (asistenciaExistente != null) {
                asistencia = asistenciaExistente;
            } else {
                asistencia = new Asistencia();
                asistencia.setEstudiante(estudiante);
                asistencia.setCurso(curso);
                asistencia.setFecha(request.getFecha());
            }

            asistencia.setEstado(Asistencia.EstadoAsistencia.valueOf(item.getEstado()));
            asistencia.setObservacion(item.getObservacion());
            asistencia.setRegistradoPor(usuario);

            return asistenciaRepository.save(asistencia);
        }).toList();
    }

    public List<Asistencia> obtenerPorEstudiante(Long estudianteId) {
        return asistenciaRepository.findByEstudianteIdOrderByFechaDesc(estudianteId);
    }

    public List<Asistencia> obtenerPorCursoYFecha(Long cursoId, LocalDate fecha) {
        return asistenciaRepository.findByCursoIdAndFecha(cursoId, fecha);
    }

    public List<Asistencia> obtenerPorRangoFechas(Long estudianteId, LocalDate fechaInicio, LocalDate fechaFin) {
        return asistenciaRepository.findByEstudianteIdAndFechaBetween(estudianteId, fechaInicio, fechaFin);
    }
}
