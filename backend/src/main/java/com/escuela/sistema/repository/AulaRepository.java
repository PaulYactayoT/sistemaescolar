package com.escuela.sistema.repository;

import com.escuela.sistema.model.Aula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AulaRepository extends JpaRepository<Aula, Long> {
    List<Aula> findByGrado(String grado);

    List<Aula> findBySede(String sede);

    List<Aula> findByActivoTrue();
}
