package com.escuela.sistema.service;

import com.escuela.sistema.dto.JustificacionRequest;
import com.escuela.sistema.model.Asistencia;
import com.escuela.sistema.model.Estudiante;
import com.escuela.sistema.model.Justificacion;
import com.escuela.sistema.model.Usuario;
import com.escuela.sistema.repository.AsistenciaRepository;
import com.escuela.sistema.repository.EstudianteRepository;
import com.escuela.sistema.repository.JustificacionRepository;
import com.escuela.sistema.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class JustificacionService {

        private final JustificacionRepository justificacionRepository;
        private final AsistenciaRepository asistenciaRepository;
        private final EstudianteRepository estudianteRepository;
        private final UsuarioRepository usuarioRepository;

        @Transactional
        public Justificacion crearJustificacion(JustificacionRequest request) {
                String username = SecurityContextHolder.getContext().getAuthentication().getName();
                Usuario usuario = usuarioRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                Asistencia asistencia = asistenciaRepository.findById(request.getAsistenciaId())
                                .orElseThrow(() -> new RuntimeException("Asistencia no encontrada"));

                Estudiante estudiante = estudianteRepository.findById(request.getEstudianteId())
                                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));

                Justificacion justificacion = new Justificacion();
                justificacion.setAsistencia(asistencia);
                justificacion.setEstudiante(estudiante);
                justificacion.setMotivo(request.getMotivo());
                justificacion.setDocumentoAdjunto(request.getDocumentoAdjunto());
                justificacion.setPresentadoPor(usuario);

                return justificacionRepository.save(justificacion);
        }

        @Transactional
        public Justificacion aprobarJustificacion(Long id) {
                String username = SecurityContextHolder.getContext().getAuthentication().getName();
                Usuario usuario = usuarioRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                Justificacion justificacion = justificacionRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Justificación no encontrada"));

                justificacion.setEstado(Justificacion.EstadoJustificacion.APROBADA);
                justificacion.setRevisadoPor(usuario);
                justificacion.setFechaRevision(LocalDateTime.now());

                return justificacionRepository.save(justificacion);
        }

        @Transactional
        public Justificacion rechazarJustificacion(Long id) {
                String username = SecurityContextHolder.getContext().getAuthentication().getName();
                Usuario usuario = usuarioRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                Justificacion justificacion = justificacionRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Justificación no encontrada"));

                justificacion.setEstado(Justificacion.EstadoJustificacion.RECHAZADA);
                justificacion.setRevisadoPor(usuario);
                justificacion.setFechaRevision(LocalDateTime.now());

                return justificacionRepository.save(justificacion);
        }

        public List<Justificacion> obtenerPorEstudiante(Long estudianteId) {
                return justificacionRepository.findByEstudianteId(estudianteId);
        }

        public List<Justificacion> obtenerPendientes() {
                return justificacionRepository.findByEstado(Justificacion.EstadoJustificacion.PENDIENTE);
        }
}
