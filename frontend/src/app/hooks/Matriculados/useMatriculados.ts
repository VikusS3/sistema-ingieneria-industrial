import React, { useState } from "react";
import { uploadExcel } from "../../lib/axiosConfig";
import {
  fetchAlumnosMatriculados,
  deleteAlumnosMatriculadosSemestre,
} from "@/src/app/services/matriculadosServices";
import { AlumnosMatriculados } from "../../types/AlumnosMatriculados";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

const MySwal = withReactContent(Swal);

export const handleFileChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  setFile: React.Dispatch<React.SetStateAction<File | null>>
) => {
  if (e.target.files) {
    setFile(e.target.files[0]);
  }
};

export const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>,
  file: File | null,
  semestre: string,
  refetch: () => void,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
) => {
  e.preventDefault();

  if (!semestre.trim()) {
    MySwal.fire({
      title: "Debe seleccionar un semestre",
      icon: "warning",
    });
    return;
  }

  if (file) {
    setLoading(true);
    const formData = new FormData();
    formData.append("archivo", file);
    formData.append("semestre", semestre);
    const response = await uploadExcel(
      "importar/alumnos-matriculados",
      formData
    );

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
  }
};

export const useMatriculados = () => {
  const [file, setFile] = useState<File | null>(null);
  const [semestre, setSemestre] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const {
    data: alumnosMatriculados = [],
    refetch,
    isLoading: queryLoading,
  } = useQuery<AlumnosMatriculados[]>({
    queryKey: ["alumnosMatriculados"],
    queryFn: fetchAlumnosMatriculados,
  });

  const refetchAlumnosMatriculados = async () => {
    try {
      await refetch();
    } catch (error) {
      console.error("Error al refetch alumnos matriculados:", error);
    }
  };

  const deleteAlumnos = async (semestre: string) => {
    if (!semestre.trim()) {
      MySwal.fire({
        title: "Debe seleccionar un semestre",
        icon: "warning",
      });
      return;
    }

    const result = await MySwal.fire({
      title: "¿Está seguro?",
      text: "No podrá revertir esta acción",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteAlumnosMatriculadosSemestre(semestre);
        MySwal.fire({
          title: "Alumnos eliminados correctamente",
          icon: "success",
        });
        refetch();
      } catch (error) {
        console.error(error);
        MySwal.fire({
          title: "Error al eliminar alumnos",
          icon: "error",
        });
      }
    }
  };

  return {
    file,
    setFile,
    semestre,
    setSemestre,
    alumnosMatriculados,
    deleteAlumnos,
    loading: loading || queryLoading,
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      handleFileChange(e, setFile),
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) =>
      handleSubmit(e, file, semestre, refetch, setLoading),
    setLoading,
    refetchAlumnosMatriculados,
  };
};
