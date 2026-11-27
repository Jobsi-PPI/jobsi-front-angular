export interface SessionUser {
  email: string;
  nombre: string;
  role: string;
  genero: string | null;
  fechaNacimiento: string | null;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  documento: number;
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  email: string;
  password: string;
  telefono: string;
  fechaNacimiento: string;
  genero: string;
  rol: string | null;
}

export interface UserProfile {
  nombre: string;
  correo: string;
  genero?: string;
  telefono?: string;
  valoracionPromedio?: number;
}
