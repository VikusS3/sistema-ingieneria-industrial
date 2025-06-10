// src/app/types/Asistensia.ts

// Este tipo describe cómo se recibe el objeto completo de la API
export type AlumnosAsistenciaResponse = {
  curso: string;
  ciclo: string;
  seccion: string;
  alumnos: AlumnoAPI[]; // Cambiado a AlumnoAPI
  id_horario: number;
};

// Este tipo describe la estructura de un alumno tal como viene de la API
// Si la API puede devolver 'asistio' como null para semanas sin marcar,
// entonces ya está bien definido aquí.
export type AlumnoAPI = {
  cod_alumno: number;
  nombre_completo: string;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  asistencias: AsistenciaItemAPI[]; // Asistencias del alumno tal como vienen de la API
};

// Este tipo describe un ítem de asistencia tal como viene de la API
// 'asistio' puede ser boolean o null
export interface AsistenciaItemAPI {
  cod_alumno: string; // Aunque en Alumno es number, la API puede devolverlo como string en este sub-objeto
  semana: number; // Es un número fijo de semana, no opcional
  asistio: boolean | null; // El estado puede ser verdadero, falso o nulo (no marcado/sin datos)
  observacion: string | null;
}

// --- Tipos para el estado local en la UI ---

// Este es el tipo que realmente usas para el estado `asistencias` en tu componente UI
// Es similar a `AlumnoAPI`, pero con 'asistencias' inicializadas para las 16 semanas
// y 'asistio' explícitamente `null | true | false` para la lógica de tu `estados` array.
export type AlumnoConAsistenciasUI = {
  cod_alumno: number;
  nombre_completo: string;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  asistencias: AsistenciaItemUI[]; // Aquí usamos el tipo para la UI
};

// Este tipo describe un ítem de asistencia tal como lo manejas en el estado local de tu UI
export interface AsistenciaItemUI {
  cod_alumno: string; // O number, según cómo lo uses en la UI para el payload
  semana: number;
  asistio: boolean | null; // Explícitamente null, true, false para el ciclo de la UI
  observacion: string | null;
}

// Este tipo describe el payload que envías al servidor
export interface AsistenciasPayload {
  id_horario: number;
  semana: number;
  asistencias: AsistenciaPayloadItem[]; // Usamos un tipo específico para el payload
}

// Este tipo describe cada ítem de asistencia dentro del payload
// Asegúrate de que `asistio` aquí coincida con lo que espera tu API
export interface AsistenciaPayloadItem {
  cod_alumno: string; // O number, según cómo tu API espere el código del alumno
  asistio: boolean | null; // La API debe poder recibir null, true o false
  observacion: string | null;
}
