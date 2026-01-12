package com.escuela.sistema.service;

import com.escuela.sistema.dto.AuthResponse;
import com.escuela.sistema.dto.LoginRequest;
import com.escuela.sistema.model.Usuario;
import com.escuela.sistema.repository.UsuarioRepository;
import com.escuela.sistema.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

        private final AuthenticationManager authenticationManager;
        private final UsuarioRepository usuarioRepository;
        private final JwtUtil jwtUtil;

        public AuthResponse login(LoginRequest request) {
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

                Usuario usuario = usuarioRepository.findByUsername(request.getUsername())
                                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                String token = jwtUtil.generateToken(usuario.getUsername(), usuario.getRol().name());

                return new AuthResponse(
                                token,
                                usuario.getUsername(),
                                "", // nombre no existe en la tabla usuarios
                                "", // apellido no existe en la tabla usuarios
                                usuario.getRol().name(),
                                usuario.getId());
        }
}
