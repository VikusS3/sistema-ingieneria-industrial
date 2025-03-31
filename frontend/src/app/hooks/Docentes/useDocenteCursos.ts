"use client";
import { fectchCursosDocente } from "@/src/app/services/docenteService";
import { CursoHorario } from "@/src/app/types/Curso";
import { useEffect, useState } from "react";

export const useDocenteCursos = () => {
  const [docente, setDocente] = useState<string | null>(null);
  const [cursos, setCursos] = useState<CursoHorario[]>([]);
  const [loading, setLoading] = useState(true);

  // Obtener el id del docente guardado en el localStorage
  let usuarioData = null;
  if (typeof window !== "undefined") {
    const storedUsuario = localStorage.getItem("usuario");
    usuarioData = storedUsuario ? JSON.parse(storedUsuario) : null;
  }

  const idDocente = usuarioData?.id;
  // Obtener los datos del docente
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fectchCursosDocente(idDocente);
        setDocente(data.docente);
        setCursos(data.cursos);
      } catch (error) {
        console.error("Error al obtener los cursos:", error);
      } finally {
        setLoading(false);
      }
    };

    if (idDocente) {
      fetchData();
    }
  }, [idDocente]);

  return { docente, cursos, loading };
};
