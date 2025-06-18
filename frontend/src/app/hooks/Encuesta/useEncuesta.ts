import React, { useState } from "react";
import { uploadExcel } from "@/src/app/lib/axiosConfig";
import { fetchEncuestaFormulario } from "@/src/app/services/encuestaService";
import { Encuesta } from "@/src/app/types/Encuesta";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

const MySwal = withReactContent(Swal);

// 👇 Maneja el cambio de archivo
const handleFileChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  setFile: React.Dispatch<React.SetStateAction<File | null>>
) => {
  if (e.target.files) {
    setFile(e.target.files[0]);
  }
};

// 👇 Maneja la subida del archivo Excel
export const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>,
  file: File | null,
  refetch: () => void,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
  formularioId: number
) => {
  e.preventDefault();

  if (!file) {
    MySwal.fire({
      title: "Debe seleccionar un archivo",
      icon: "warning",
    });
    return;
  }

  setLoading(true);
  const formData = new FormData();
  formData.append("file", file);
  formData.append("formulario_id", formularioId.toString());

  const response = await uploadExcel(`importar/encuestas`, formData);

  if (response.status === 200) {
    MySwal.fire({
      title: "Archivo subido correctamente",
      icon: "success",
    });
    refetch();
  } else {
    if ("message" in response) {
      MySwal.fire({
        title:
          "El archivo es muy grande, se subió una parte. Por favor, vuelva a intentarlo con el resto.",
        icon: "warning",
        text: response.message,
      });
      console.error(response.message);
    } else {
      alert("Error al subir el archivo");
    }
  }

  setLoading(false);
};

// ✅ Hook personalizado
export const useEncuestas = (formularioId: number) => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    data,
    isLoading: queryLoading,
    refetch,
  } = useQuery({
    queryKey: ["encuestas", formularioId],
    queryFn: () => fetchEncuestaFormulario(formularioId),
    enabled: !!formularioId,
  });

  // ✅ Validación defensiva: asegurar que `encuestas` sea un array
  const encuestas: Encuesta[] = Array.isArray(data) ? data : [];

  const refetchEncuestas = async () => {
    try {
      await refetch();
    } catch (error) {
      console.error("Error al refetch encuestas:", error);
    }
  };

  return {
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      handleFileChange(e, setFile),
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) =>
      handleSubmit(e, file, refetchEncuestas, setLoading, formularioId),
    setFile,
    file,
    refetchEncuestas,
    encuestas,
    loading: loading || queryLoading,
  };
};
