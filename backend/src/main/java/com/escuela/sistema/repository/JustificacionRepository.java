package com.escuela.sistema.repository;

import com.escuela.sistema.model.Justificacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JustificacionRepository extends JpaRepository<Justificacion, Long> {
    List<Justificacion> findByEstudianteId(Long estudianteId);

    List<Justificacion> findByEstado(Justificacion.EstadoJustificacion estado);
}
