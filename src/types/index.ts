export interface User {
  id: number;
  username: string;
  rol: 'TICs' | 'JAF' | 'ASESORIA';
  token: string;
}

export interface Postulante {
  id: number;
  nombre: string;
  cedula_identidad: number;
  celular: number;
  experiencia_general: number;
  carrera: string;
  archivo_ci: string;
  archivo_hoja_de_vida: string;
  archivo_no_militancia: string;
  archivo_screenshot_celular: string;
}

export interface Adjudicado {
  id: number;
  nombre: string;
  cedula_identidad: number;
  celular: number;
  nombre_proceso?: string;
  cantidad_casos?: number;
  monto_numeral?: string;
  responsable_unidad_solicitante?: string;
  nro_control: number;
  nro_grupo?: number;
  nro_adjudicacion: number;
  nro_preventivo: number;
  nro_certificacion_poa: number;
  nro_fuc: number;
  archivo_ci: string;
  archivo_hoja_de_vida: string;
}

export interface Seleccionado {
  id: number;
  nombre: string;
  cedula_identidad: number;
  celular: number;
  direccion: string;
  archivo_ci: string;
  archivo_hoja_de_vida: string;
}

export interface ConContrato {
  id: number;
  id_postulante: number;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  cedula_identidad: number;
  celular: number;
  carrera: string;
  nro_control: number;
  nro_grupo: number;
  nro_adjudicacion: number;
  nro_preventivo: number;
  nro_certificacion_poa: number;
  nro_pdse: number;
  nro_fuc: number;
  archivo_ci: string;
  archivo_hoja_de_vida: string;
}

export interface ProcesoContratacion {
  id: number;
  nombre_proceso: string;
  nombre_proceso_mayusculas: string;
  monto_literal?: string;
  monto_numeral: string;
  cantidad_casos: number;
  unidad_solicitante: string;
  responsable_unidad_solicitante: string;
  fecha_firma?: string;
}

export interface PostulanteDetalle extends Postulante {
  apellido_paterno?: string;
  apellido_materno?: string;
  fecha_nacimiento?: string;
  expedicion?: string;
  grado_instruccion?: string;
  ciudad?: string;
  zona?: string;
  calle_avenida?: string;
  numero_domicilio?: string;
  email?: string;
  telefono?: number;
}