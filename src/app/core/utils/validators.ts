import { HttpErrorResponse } from '@angular/common/http';

/**
 * Reglas de validación espejo del back (ReglasValidacion.java / PoliticaClave.java).
 * Si el back cambia, actualizar aquí también. El back siempre vuelve a validar.
 */
export const REGLAS = {
  nombreMin: 2,
  nombreMax: 50,
  patronNombre: /^\p{L}+(?:[ '\-]\p{L}+)*$/u,
  correoMax: 100,
  patronCorreo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  patronTelefono: /^3\d{9}$/,
  documentoMax: 15,
  edadMinima: 14,
  claveMin: 8,
  claveMax: 64,
  tituloMin: 5,
  tituloMax: 150,
  descripcionMin: 20,
  descripcionMax: 500,
  pagoMin: 1000,
  pagoMax: 10_000_000,
} as const;

/** Mensaje del back (`{message, status}`) o uno por defecto. */
export function apiMessage(err: unknown, fallback: string): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return 'No se pudo conectar con el servidor. Intenta de nuevo.';
    const msg = err.error?.message;
    if (typeof msg === 'string' && msg.trim()) return msg;
  }
  return fallback;
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
}

export interface RequisitoClave {
  texto: string;
  cumple: boolean;
}

/** Requisitos de contraseña para mostrar en vivo (mismos del back). */
export function requisitosClave(clave: string, nombre = '', correo = ''): RequisitoClave[] {
  const fragmentos = [
    ...normalizar(nombre).split(/[^a-z0-9]+/),
    ...normalizar(correo.split('@')[0] ?? '').split(/[^a-z0-9]+/),
  ].filter((f) => f.length >= 3);
  const claveNorm = normalizar(clave);

  return [
    {
      texto: `Entre ${REGLAS.claveMin} y ${REGLAS.claveMax} caracteres`,
      cumple: clave.length >= REGLAS.claveMin && clave.length <= REGLAS.claveMax,
    },
    { texto: 'Una letra mayúscula', cumple: /\p{Lu}/u.test(clave) },
    { texto: 'Una letra minúscula', cumple: /\p{Ll}/u.test(clave) },
    { texto: 'Un número', cumple: /\d/.test(clave) },
    { texto: 'Un carácter especial (. * # $ ! @)', cumple: /[^\p{L}\d]/u.test(clave) },
    { texto: 'Sin espacios', cumple: clave.length > 0 && !/\s/.test(clave) },
    {
      texto: 'Sin tu nombre ni tu correo',
      cumple: clave.length > 0 && !fragmentos.some((f) => claveNorm.includes(f)),
    },
  ];
}

function validarNombre(valor: string, campo: string, opcional = false): string | null {
  const v = valor.trim();
  if (!v) return opcional ? null : `${campo} es obligatorio.`;
  if (v.length < REGLAS.nombreMin || v.length > REGLAS.nombreMax) {
    return `${campo} debe tener entre ${REGLAS.nombreMin} y ${REGLAS.nombreMax} caracteres.`;
  }
  if (!REGLAS.patronNombre.test(v)) {
    return `${campo} solo puede contener letras, espacios, guion o apóstrofo.`;
  }
  return null;
}

export interface DatosRegistro {
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  email: string;
  cedula: string;
  celular: string;
  fechaNacimiento: string;
  password: string;
  confirmPassword: string;
}

/** Devuelve el primer error del formulario de registro, o null si es válido. */
export function validarRegistro(d: DatosRegistro): string | null {
  const err =
    validarNombre(d.nombre, 'El nombre') ??
    validarNombre(d.primerApellido, 'El primer apellido') ??
    validarNombre(d.segundoApellido, 'El segundo apellido', true);
  if (err) return err;

  const email = d.email.trim();
  if (!email) return 'El correo es obligatorio.';
  if (!REGLAS.patronCorreo.test(email) || email.length > REGLAS.correoMax) {
    return 'El correo no tiene un formato válido.';
  }

  const cedula = d.cedula.trim();
  if (!/^\d+$/.test(cedula) || Number(cedula) <= 0) {
    return 'El documento debe ser un número positivo.';
  }
  if (cedula.length > REGLAS.documentoMax) {
    return `El documento debe tener máximo ${REGLAS.documentoMax} dígitos.`;
  }

  if (!REGLAS.patronTelefono.test(d.celular.trim())) {
    return 'El teléfono debe ser un celular de 10 dígitos que empiece por 3.';
  }

  if (!d.fechaNacimiento) return 'La fecha de nacimiento es obligatoria.';
  const nacimiento = new Date(`${d.fechaNacimiento}T00:00:00`);
  const hoy = new Date();
  if (isNaN(nacimiento.getTime()) || nacimiento >= hoy) {
    return 'La fecha de nacimiento debe ser una fecha pasada.';
  }
  const limite = new Date(hoy.getFullYear() - REGLAS.edadMinima, hoy.getMonth(), hoy.getDate());
  if (nacimiento > limite) {
    return `Debes tener al menos ${REGLAS.edadMinima} años para registrarte.`;
  }

  const faltantes = requisitosClave(d.password, d.nombre, email).filter((r) => !r.cumple);
  if (faltantes.length) {
    return `La contraseña no cumple: ${faltantes.map((r) => r.texto.toLowerCase()).join(', ')}.`;
  }
  if (d.password !== d.confirmPassword) return 'Las contraseñas no coinciden.';
  return null;
}

export interface DatosJob {
  titulo: string;
  descripcion: string;
  pago: number | null;
  ubicacion: string;
}

/** Devuelve el primer error del formulario de publicar Job, o null si es válido. */
export function validarJob(d: DatosJob): string | null {
  const titulo = d.titulo.trim();
  if (!titulo) return 'El título es obligatorio.';
  if (titulo.length < REGLAS.tituloMin || titulo.length > REGLAS.tituloMax) {
    return `El título debe tener entre ${REGLAS.tituloMin} y ${REGLAS.tituloMax} caracteres.`;
  }
  if (!/\p{L}/u.test(titulo)) return 'El título debe contener letras, no solo números o símbolos.';

  const desc = d.descripcion.trim();
  if (!desc) return 'La descripción es obligatoria.';
  if (desc.length < REGLAS.descripcionMin || desc.length > REGLAS.descripcionMax) {
    return `La descripción debe tener entre ${REGLAS.descripcionMin} y ${REGLAS.descripcionMax} caracteres.`;
  }

  if (d.pago === null || d.pago === undefined || isNaN(Number(d.pago))) {
    return 'El pago es obligatorio.';
  }
  if (d.pago < REGLAS.pagoMin) return 'El pago mínimo es $1.000.';
  if (d.pago > REGLAS.pagoMax) return 'El pago máximo es $10.000.000.';

  if (!d.ubicacion) return 'La ubicación es obligatoria.';
  return null;
}
