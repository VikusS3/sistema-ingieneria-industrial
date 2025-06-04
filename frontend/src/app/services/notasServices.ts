/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import { Alumno, Notas, AlumnosConNotas } from "@/src/app/types/Notas"; // si aplica

type AlumnoExtendido = Alumno & Partial<Notas>; // para incluir notas opcionales

export const getAlumnosConNotas = async (
  id_horario: string
): Promise<AlumnosConNotas & { alumnos: AlumnoExtendido[] }> => {
  const { data: alumnosData } = await api.get(
    `/docentes/${id_horario}/alumnos`
  );
  let notasData;
  console.log("AlumnosData", alumnosData);
  try {
    const response = await api.get(`/notas/${id_horario}`);
    notasData = response.data;
  } catch (error: any) {
    // Si el endpoint de notas falla (por ejemplo 404 si aún no hay notas), lo ignoramos
    notasData = { notas: [] };
    console.warn("No se encontraron notas para este horario.", error);
  }

  const notasMap = new Map<string, Notas>(
    (notasData.notas || []).map((n: Notas) => [n.cod_alumno, n])
  );

  const alumnosConNotas = alumnosData.alumnos.map((alumno: Alumno) => {
    const nota = notasMap.get(String(alumno.cod_alumno));
    return {
      ...alumno,
      id: nota?.id,
      nota1: nota?.nota1 ?? undefined,
      nota2: nota?.nota2 ?? undefined,
      nota3: nota?.nota3 ?? undefined,
      promedio: nota?.promedio ?? undefined,
      promedio_letras: nota?.promedio_letras ?? undefined,
    };
  });

  return {
    curso: alumnosData.curso,
    ciclo: alumnosData.ciclo,
    seccion: alumnosData.seccion,
    alumnos: alumnosConNotas,
  };
};

export const registrarNota = async (nota: Notas) => {
  const { data } = await api.post("/notas", nota);
  return data;
};

export const actualizarNota = async (id: number, nota: Notas) => {
  const { data } = await api.put(`/notas/${id}`, nota);
  return data;
};
