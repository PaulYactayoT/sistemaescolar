package com.escuela.sistema.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "aulas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Aula {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 50)
    private String grado;

    @Column(length = 10)
    private String seccion;

    @Column(length = 50)
    private String nivel;

    @Column(length = 100)
    private String sede;

    private Integer capacidad;

    @Column(nullable = false)
    private Boolean activo = true;
}
