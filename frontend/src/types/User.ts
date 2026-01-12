export enum Rol {
  ADMIN = 'admin',
  DOCENTE = 'docente',
  PADRE = 'padre',
  ESTUDIANTE = 'estudiante'
}

export interface Usuario {
  id: number;
  username: string;
  nombre: string;
  apellido: string;
  dni?: string;
  telefono?: string;
  direccion?: string;
  rol: Rol;
  activo: boolean;
}

export interface AuthResponse {
  token: string;
  username: string;
  nombre: string;
  apellido: string;
  rol: string;
  usuarioId: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}
