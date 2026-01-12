package com.escuela.sistema.repository;

import com.escuela.sistema.model.Padre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PadreRepository extends JpaRepository<Padre, Long> {
    Optional<Padre> findByUsuarioId(Long usuarioId);

    List<Padre> findByActivoTrue();
}
