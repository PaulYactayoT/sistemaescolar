package com.escuela.sistema.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "padres")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Padre {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @Column(length = 100)
    private String ocupacion;

    @Column(name = "lugar_trabajo", length = 150)
    private String lugarTrabajo;

    @Column(nullable = false)
    private Boolean activo = true;
}
