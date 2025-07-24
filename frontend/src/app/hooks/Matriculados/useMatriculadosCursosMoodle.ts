/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { generarReporteAlumnosCursos } from "../../services/alumnosCursosServices";

type FilesState = {
  matriculados: File | null;
  cursos: File | null;
};

export function useMatriculadosCursosMoodle() {
  const [files, setFiles] = useState<FilesState>({
    matriculados: null,
    cursos: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChangeMatriculados = (file: File | null) =>
    setFiles((prev) => ({ ...prev, matriculados: file }));

  const onChangeCursos = (file: File | null) =>
    setFiles((prev) => ({ ...prev, cursos: file }));

  const handleSubmit = async () => {
    setError(null);
    if (!files.matriculados || !files.cursos) {
      setError("Debes seleccionar ambos archivos.");
      return;
    }

    try {
      setLoading(true);
      await generarReporteAlumnosCursos({
        matriculados: files.matriculados,
        cursos: files.cursos,
      });
    } catch (e: any) {
      console.error(e);
      setError("Ocurrió un error al generar/descargar el reporte.");
    } finally {
      setLoading(false);
    }
  };

  return {
    files,
    loading,
    error,
    onChangeMatriculados,
    onChangeCursos,
    handleSubmit,
  };
}
