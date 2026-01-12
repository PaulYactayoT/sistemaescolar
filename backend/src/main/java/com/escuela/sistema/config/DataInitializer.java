package com.escuela.sistema.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    @Override
    public void run(String... args) throws Exception {
        log.info("Conectado a base de datos MySQL existente 'colegiogestion'.");
        log.info("No se requiere inicialización de datos - usando datos existentes.");
    }
}
