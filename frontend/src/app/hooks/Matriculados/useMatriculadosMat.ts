/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { uploadExcel } from "../../lib/axiosConfig";
import {
  fetchAlumnosMat,
  deleteAlumnosMat,
} from "@/src/app/services/alumnosMat";
import { AlumnosMat } from "../../types/AlumnosMat";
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
  maestria: string,
  refetch: () => void,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
) => {
  e.preventDefault();

  if (!maestria.trim()) {
    MySwal.fire({
      title: "Debe seleccionar una maestría",
      icon: "warning",
    });
    return;
  }

  if (file) {
    setLoading(true); // Activa el loading antes de la solicitud.
    const formData = new FormData();
    formData.append("archivo", file);
    formData.append("cod_maestria", maestria);

    try {
      const response = await uploadExcel("importar/alumnos-mat", formData);

      if (response.status === 200) {
        MySwal.fire({
          title: "Archivo subido correctamente",
          icon: "success",
        });
        await refetch(); // Solo ejecuta refetch si el archivo fue cargado correctamente.
      } else {
        MySwal.fire({
          title: "Error al subir el archivo",
          icon: "error",
          text: "message" in response ? response.message : "Error desconocido.",
        });
      }
    } catch (error: any) {
      console.error("Error al subir el archivo:", error);
      if (error.response && error.response.status === 422) {
        const errors = error.response.data.errors;
        let errorMessage = "Por favor corrija los siguientes errores:\n";

        Object.keys(errors).forEach((field) => {
          errorMessage += `- ${errors[field].join(", ")}\n`;
        });

        MySwal.fire({
          title: "Errores de validación",
          text: errorMessage,
          icon: "error",
        });
      } else {
        MySwal.fire({
          title: "Error inesperado",
          text: "Hubo un problema al procesar la solicitud.",
          icon: "error",
        });
      }
    } finally {
      setLoading(false); // Asegúrate de desactivar el loading una vez finalizado el proceso.
    }
  }
};

export const useMatriculadosMat = () => {
  const [file, setFile] = useState<File | null>(null);
  const [maestria, setMaestria] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const {
    data: AlumnosMat = [],
    refetch,
    isLoading: queryLoading,
  } = useQuery<AlumnosMat[]>({
    queryKey: ["alumnosMat"],
    queryFn: fetchAlumnosMat,
  });

  const refetchAlumnosMatriculados = async () => {
    try {
      await refetch();
    } catch (error) {
      console.error("Error al refetch alumnos matriculados:", error);
    }
  };

  const deleteAlumnos = async (cod_maestria: string) => {
    if (!cod_maestria.trim()) {
      MySwal.fire({
        title: "Debe seleccionar una maestría",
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
        await deleteAlumnosMat(cod_maestria);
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

  // Transformamos los datos para tener las asignaturas agrupadas
  const formattedAlumnosMat = AlumnosMat.map((alumno) => {
    const asignaturas = alumno.des_asignaturas.split(", "); // Asumimos que las asignaturas están separadas por coma
    return {
      ...alumno,
      des_asignatura: asignaturas.join(", "), // Unimos las asignaturas nuevamente
    };
  });

  return {
    file,
    setFile,
    maestria,
    setMaestria,
    AlumnosMat: formattedAlumnosMat,
    deleteAlumnos,
    loading: loading || queryLoading,
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      handleFileChange(e, setFile),
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) =>
      handleSubmit(e, file, maestria, refetch, setLoading),
    setLoading,
    refetchAlumnosMatriculados,
  };
};
