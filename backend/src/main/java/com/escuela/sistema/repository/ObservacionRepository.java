package com.escuela.sistema.repository;

import com.escuela.sistema.model.Observacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ObservacionRepository extends JpaRepository<Observacion, Long> {
    List<Observacion> findByEstudianteId(Long estudianteId);

    List<Observacion> findByEstudianteIdAndCursoId(Long estudianteId, Long cursoId);
}
