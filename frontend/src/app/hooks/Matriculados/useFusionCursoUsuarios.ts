/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { generarFusionCursosUsuarios } from "../../services/alumnosCursosServices";

type FilesState = {
  cursos: File | null;
  usuarios: File | null;
};

export function useFusionCursoUsuarios() {
  const [filesFusion, setFilesFusion] = useState<FilesState>({
    cursos: null,
    usuarios: null,
  });
  const [loadingFusion, setLoadingFusion] = useState(false);
  const [errorFusion, setErrorFusion] = useState<string | null>(null);

  const onChangeCursosFusion = (file: File | null) =>
    setFilesFusion((prev) => ({ ...prev, cursos: file }));

  const onChangeUsuariosFusion = (file: File | null) =>
    setFilesFusion((prev) => ({ ...prev, usuarios: file }));

  const handleSubmitFusion = async () => {
    setErrorFusion(null);
    if (!filesFusion.cursos || !filesFusion.usuarios) {
      setErrorFusion("Debes seleccionar ambos archivos.");
      return;
    }

    try {
      setLoadingFusion(true);
      await generarFusionCursosUsuarios({
        cursos: filesFusion.cursos,
        usuarios: filesFusion.usuarios,
      });
    } catch (e: any) {
      console.error(e);
      setErrorFusion("Ocurrió un error al generar/descargar el reporte.");
    } finally {
      setLoadingFusion(false);
    }
  };

  return {
    filesFusion,
    loadingFusion,
    errorFusion,
    onChangeCursosFusion,
    onChangeUsuariosFusion,
    handleSubmitFusion,
  };
}
