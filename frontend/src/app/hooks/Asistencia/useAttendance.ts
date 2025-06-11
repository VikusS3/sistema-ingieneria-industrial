/* eslint-disable @typescript-eslint/no-explicit-any */
// Create a new file at hooks/useAttendance.ts
// This is the proposed new hook file
import { useState, useEffect, useRef } from "react";
import {
  useAlumnosConAsistencia,
  useGuardarAsistencia,
} from "@/src/app/hooks/Asistencia/useAsistencias";
import {
  AlumnoConAsistenciasUI,
  AsistenciaItemUI,
  AsistenciasPayload,
} from "@/src/app/types/Asistensia";
import { estados } from "@/src/app/constants/asistencia";

export const useAttendance = (idHorario: string) => {
  const { data, isLoading, error } = useAlumnosConAsistencia(idHorario);
  const { mutate: guardarAsistencia, isPending: isSaving } =
    useGuardarAsistencia(idHorario);

  const [asistencias, setAsistencias] = useState<AlumnoConAsistenciasUI[]>([]);
  const [semanaActual, setSemanaActual] = useState<number>(1);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (Array.isArray(data?.alumnos) && data.alumnos.length > 0) {
      const alumnosConAsistencias = data.alumnos.map((alumno: any) => ({
        ...alumno,
        asistencias: [...Array(16)].map((_, i) => {
          const found = alumno.asistencias.find(
            (a: AsistenciaItemUI) => a.semana === i + 1
          );
          return {
            semana: i + 1,
            asistio:
              found?.asistio === 1 ? true : found?.asistio === 0 ? false : null,
            observacion: found?.observacion ?? null,
          };
        }),
      }));
      setAsistencias(alumnosConAsistencias);
      isInitialized.current = true;
    }
  }, [data]);

  const toggleAsistencia = (alumnoIndex: number, semanaIndex: number) => {
    setAsistencias((prev) => {
      const copia = [...prev];
      const actual = copia[alumnoIndex].asistencias[semanaIndex];
      const estadoActual = actual.asistio;
      const nuevoEstadoIndex =
        (estados.indexOf(estadoActual) + 1) % estados.length;
      const nuevoEstado = estados[nuevoEstadoIndex];

      actual.asistio = nuevoEstado;
      return copia;
    });
  };

  const handleGuardarAsistencias = () => {
    const asistenciasSemana = asistencias
      .map((alumno) => {
        const asistenciaSemana = alumno.asistencias.find(
          (a: AsistenciaItemUI) => a.semana === semanaActual
        );
        return {
          cod_alumno: String(alumno.cod_alumno),
          asistio: asistenciaSemana?.asistio,
          observacion: asistenciaSemana?.observacion ?? null,
        };
      })
      .filter((a) => a.asistio !== undefined && a.asistio !== null);

    if (asistenciasSemana.length === 0) {
      return { error: "No hay asistencias marcadas para esta semana" };
    }

    const payload: AsistenciasPayload = {
      id_horario: parseInt(idHorario),
      semana: semanaActual,
      asistencias: asistenciasSemana.map((a) => ({
        cod_alumno: a.cod_alumno,
        asistio: a.asistio === undefined ? null : a.asistio,
        observacion: a.observacion ?? null,
      })),
    };

    guardarAsistencia(payload);
  };

  return {
    data,
    isLoading,
    error,
    asistencias,
    semanaActual,
    setSemanaActual,
    setAsistencias,
    toggleAsistencia,
    handleGuardarAsistencias,
    isSaving,
  };
};
