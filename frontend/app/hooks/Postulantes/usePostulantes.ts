import React, { useEffect, useState } from "react";
import { uploadExcel } from "@/app/lib/axiosConfig";
import { fetchAlumnosInscritos } from "@/app/services/alumnosServices";
import { useCallback } from "react";
import { AlumnosInscritos } from "@/app/types";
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
  loadAlumnosInscritos: () => void
) => {
  e.preventDefault();

  if (file) {
    const response = await uploadExcel("importar/alumnos-inscritos", file);

    if (response.status === 200) {
      MySwal.fire({
        title: "Archivo subido correctamente",
        icon: "success",
      });
      loadAlumnosInscritos();
    } else {
      if ("message" in response) {
        alert(response.message);
        console.error(response.message);
      } else {
        alert("Error al subir el archivo");
      }
    }
  }
};

export const usePostulantes = () => {
  const [file, setFile] = useState<File | null>(null);
  const [alumnosInscritos, setAlumnosInscritos] = useState<AlumnosInscritos[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadAlumnosInscritos = useCallback(async () => {
    try {
      const alumnosInscritosData = await fetchAlumnosInscritos(currentPage);
      setAlumnosInscritos(alumnosInscritosData.data);
      setTotalPages(alumnosInscritosData.last_page);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadAlumnosInscritos();
  }, [loadAlumnosInscritos]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      handleFileChange(e, setFile),
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) =>
      handleSubmit(e, file, loadAlumnosInscritos),
    alumnosInscritos,
    loading,
    totalPages,
    currentPage,
    handlePageChange,
  };
};
