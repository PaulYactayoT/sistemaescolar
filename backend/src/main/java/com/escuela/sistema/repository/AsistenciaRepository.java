package com.escuela.sistema.repository;

import com.escuela.sistema.model.Asistencia;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AsistenciaRepository extends JpaRepository<Asistencia, Long> {

    List<Asistencia> findByEstudianteIdAndFechaBetween(Long estudianteId, LocalDate fechaInicio, LocalDate fechaFin);

    List<Asistencia> findByCursoIdAndFecha(Long cursoId, LocalDate fecha);

    Optional<Asistencia> findByEstudianteIdAndCursoIdAndFecha(Long estudianteId, Long cursoId, LocalDate fecha);

    @Query("SELECT a FROM Asistencia a WHERE a.estudiante.id = :estudianteId ORDER BY a.fecha DESC")
    List<Asistencia> findByEstudianteIdOrderByFechaDesc(@Param("estudianteId") Long estudianteId);

    @Query("SELECT a FROM Asistencia a WHERE a.estudiante.aula.id = :aulaId AND a.fecha = :fecha")
    List<Asistencia> findByAulaIdAndFecha(@Param("aulaId") Long aulaId, @Param("fecha") LocalDate fecha);
}
