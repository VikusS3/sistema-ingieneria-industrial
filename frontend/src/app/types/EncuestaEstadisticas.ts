export interface EstadisticasGenerales {
  promedios: {
    motivacion: number;
    claridad: number;
    metodos: number;
    actitud: number;
    objetivos: number;
    material: number;
    expectativas: number;
    novedad: number;
    soporte: number;
    comunicacion: number;
    tramites: number;
    respuesta: number;
  };
  indice_satisfaccion: number;
  distribucion: {
    [campo: string]: { [valor: string]: number }; // Ej. { "1": 4, "2": 7, ... }
  };
  total_encuestas: number;
  total_estudiantes_estimado: number;
}

export interface EstadisticasPorPrograma {
  programa: string;
  promedios_docente: {
    motivacion: number;
    claridad: number;
    metodos: number;
    actitud: number;
  };
  promedios_curso: {
    objetivos: number;
    material: number;
    expectativas: number;
    novedad: number;
  };
  promedios_unidad: {
    soporte: number;
    comunicacion: number;
    tramites: number;
    respuesta: number;
  };
  satisfaccion_docente: number;
  satisfaccion_curso: number;
  satisfaccion_unidad: number;
  porcentaje_por_ciclo: {
    [ciclo: string]: number;
  };
}
