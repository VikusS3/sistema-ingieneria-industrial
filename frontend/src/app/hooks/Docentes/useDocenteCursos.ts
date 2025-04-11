"use client";
import { fectchCursosDocente } from "@/src/app/services/docenteService";
// import { CursoHorario } from "@/src/app/types/Curso";
// import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

export const useDocenteCursos = (idDocente: number) => {
  const query = useQuery({
    queryKey: ["docenteCursos", idDocente], // La clave única incluye el ID
    queryFn: () => fectchCursosDocente(idDocente),
    enabled: !!idDocente, // Solo se ejecuta si idDocente tiene valor
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
  });

  return {
    docente: query.data?.docente || null,
    cursos: query.data?.cursos || [],
    loading: query.isLoading,
    error: query.error,
  };
};
