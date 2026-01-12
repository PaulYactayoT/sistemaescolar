package com.escuela.sistema.repository;

import com.escuela.sistema.model.Nota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotaRepository extends JpaRepository<Nota, Long> {

    List<Nota> findByEstudianteId(Long estudianteId);

    List<Nota> findByEstudianteIdAndCursoId(Long estudianteId, Long cursoId);

    List<Nota> findByEstudianteIdAndPeriodoAndAnio(Long estudianteId, String periodo, Integer anio);

    @Query("SELECT n FROM Nota n WHERE n.curso.id = :cursoId AND n.periodo = :periodo AND n.anio = :anio")
    List<Nota> findByCursoIdAndPeriodoAndAnio(@Param("cursoId") Long cursoId, @Param("periodo") String periodo,
            @Param("anio") Integer anio);
}
