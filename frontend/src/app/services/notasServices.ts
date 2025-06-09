/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import { Alumno, Notas, AlumnosConNotas } from "@/src/app/types/Notas"; // si aplica

type AlumnoExtendido = Alumno & Partial<Notas>; // para incluir notas opcionales

// export const getAlumnosConNotas = async (
//   id_horario: string
// ): Promise<AlumnosConNotas & { alumnos: AlumnoExtendido[] }> => {
//   const { data: alumnosData } = await api.get(
//     `/docentes/${id_horario}/alumnos-notas`
//   );
//   let notasData;

//   try {
//     const response = await api.get(`/notas/${id_horario}`);
//     notasData = response.data; // notasData es un array
//   } catch (error: any) {
//     notasData = []; // aquí igual un array vacío
//     console.warn("No se encontraron notas para este horario.", error);
//   }

//   const notasMap = new Map<string, Notas>(
//     (notasData || []).map((n: Notas) => [n.cod_alumno, n])
//   );

//   const alumnosConNotas = alumnosData.alumnos.map((alumno: Alumno) => {
//     const nota = notasMap.get(String(alumno.cod_alumno));
//     return {
//       ...alumno,
//       id: nota?.id,
//       nota1: nota?.nota1 ?? undefined,
//       nota2: nota?.nota2 ?? undefined,
//       nota3: nota?.nota3 ?? undefined,
//       promedio: nota?.promedio ?? undefined,
//       promedio_letras: nota?.promedio_letras ?? undefined,
//     };
//   });

//   return {
//     curso: alumnosData.curso,
//     ciclo: alumnosData.ciclo,
//     seccion: alumnosData.seccion,
//     alumnos: alumnosConNotas,
//   };
// };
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
