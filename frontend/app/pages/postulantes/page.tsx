"use client";
import React, { useState } from "react";
import { uploadExcel } from "@/app/lib/axiosConfig";

const SubirArchivo: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (file) {
      const response = await uploadExcel("importar/alumnos-inscritos", file);

      if (response.status === 200) {
        alert("Archivo subido correctamente");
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

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFileChange} />
      <button type="submit">Subir Archivo</button>
    </form>
  );
};

export default SubirArchivo;
