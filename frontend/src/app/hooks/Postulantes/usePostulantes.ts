import React, { useEffect, useState } from "react";
import { uploadExcel } from "@/src/app/lib/axiosConfig";
import {
  fetchAlumnosInscritos,
  deleteAlumnosSemestre,
} from "@/src/app/services/alumnosServices";
import { useCallback } from "react";
import { AlumnosInscritos } from "@/src/app/types/AlumnosInscritos";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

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
  loadAlumnosInscritos: () => void,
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
    const response = await uploadExcel("importar/alumnos-inscritos", formData);

    if (response.status === 200) {
      MySwal.fire({
        title: "Archivo subido correctamente",
        icon: "success",
      });
      loadAlumnosInscritos();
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

export const usePostulantes = () => {
  const [file, setFile] = useState<File | null>(null);
  const [semestre, setSemestre] = useState<string>("");
  const [alumnosInscritos, setAlumnosInscritos] = useState<AlumnosInscritos[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  const loadAlumnosInscritos = useCallback(async () => {
    try {
      const alumnosInscritosData = await fetchAlumnosInscritos();
      setAlumnosInscritos(alumnosInscritosData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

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
        await deleteAlumnosSemestre(semestre);
        MySwal.fire({
          title: "Alumnos eliminados correctamente",
          icon: "success",
        });
        loadAlumnosInscritos();
      } catch (error) {
        console.error(error);
        MySwal.fire({
          title: "Error al eliminar alumnos",
          icon: "error",
        });
      }
    }
  };

  useEffect(() => {
    loadAlumnosInscritos();
  }, [loadAlumnosInscritos]);

  return {
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      handleFileChange(e, setFile),
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) =>
      handleSubmit(e, file, semestre, loadAlumnosInscritos, setLoading),
    setSemestre,
    semestre,
    alumnosInscritos,
    loading,
    deleteAlumnos,
  };
};
