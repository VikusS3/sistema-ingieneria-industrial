/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import { Alumno, Notas, AlumnosConNotas } from "@/src/app/types/Notas"; // si aplica

type AlumnoExtendido = Alumno & Partial<Notas>; // para incluir notas opcionales

export const getAlumnosConNotas = async (
  id_horario: string
): Promise<AlumnosConNotas & { alumnos: AlumnoExtendido[] }> => {
  try {
    const { data: alumnosData } = await api.get(
      `/docentes/${id_horario}/alumnos-notas`
    );
    // Como ya trae las notas, devuelves directamente:
    return {
      curso: alumnosData.curso,
      ciclo: alumnosData.ciclo,
      seccion: alumnosData.seccion,
      alumnos: alumnosData.alumnos, // ya con las notas integradas
    };
  } catch (error: any) {
    console.warn("Error al obtener los alumnos con notas:", error);
    return {
      curso: "",
      ciclo: "",
      seccion: 0,
      alumnos: [],
    };
  }
};

export const registrarNota = async (nota: Notas) => {
  try {
    const { data } = await api.post("/notas", nota);
    return data;
  } catch (error: any) {
    console.error("Error al registrar la nota:", error);
    throw error;
  }
};

export const actualizarNota = async (id: number, nota: Notas) => {
  try {
    const { data } = await api.put(`/notas/${id}`, nota);
    return data;
  } catch (error: any) {
    console.error("Error al actualizar la nota:", error);
    throw error;
  }
};

export const guardarNotasPorLote = async (notas: Notas[]) => {
  try {
    const { data } = await api.post("/notas/lote", notas);
    return data;
  } catch (error: any) {
    console.error("Error al guardar notas por lote:", error);
    throw error;
  }
};
