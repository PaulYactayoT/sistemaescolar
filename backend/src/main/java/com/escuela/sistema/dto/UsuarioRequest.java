package com.escuela.sistema.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UsuarioRequest {
    private String username;
    private String password;
    private String nombre;
    private String apellido;
    private String dni;
    private String telefono;
    private String direccion;
    private String rol;
}
