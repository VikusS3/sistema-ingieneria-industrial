"use client";

import TableSkeletonAlumnosInscritos from "@/src/app/components/skeletons/SkeletonAlumnosInscritos";

import { useMatriculadosMat } from "../../hooks/Matriculados/useMatriculadosMat";
import MatriculadosMatTable from "../../components/matriculados/TableMatriculadosMat";
import SearchBar from "../../components/ui/SearchBar";
import { searchFieldAlumnosMatriculados } from "../../constants/searchFields";
import { useMemo, useState } from "react";
import { AlumnosMat } from "../../types/AlumnosMat";

interface AlumnosMatriculadosListProps {
  shouldRefresh: boolean;
}

export default function AlumnosMatriculadosList({}: AlumnosMatriculadosListProps) {
  const { AlumnosMat, loading } = useMatriculadosMat();

  const [searchQuery, setSearchQuery] = useState<string>(""); // Estado del filtro de búsqueda
  const [searchField, setSearchField] = useState<string>(""); // Campo por el que filtrar

  const handleSearch = (field: string, query: string) => {
    setSearchField(field); // Cambiar el campo a buscar
    setSearchQuery(query); // Actualizar la consulta de búsqueda
  };

  // Filtrar los datos
  const filteredData = useMemo(() => {
    if (!searchQuery) return AlumnosMat; // Si no hay búsqueda, mostramos todos los alumnos
    return AlumnosMat.filter((alumno) => {
      const value = alumno[searchField as keyof AlumnosMat]
        ?.toString()
        ?.toLowerCase();
      return value?.includes(searchQuery.toLowerCase());
    });
  }, [AlumnosMat, searchQuery, searchField]);

  if (loading) {
    return <TableSkeletonAlumnosInscritos />;
  }

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-4">Lista de Alumnos Matriculados</h2>

      <SearchBar
        fields={searchFieldAlumnosMatriculados} // Los campos que se pueden buscar
        onSearch={handleSearch} // La función que maneja la búsqueda
      />
      <MatriculadosMatTable alumnosMatriculados={filteredData} />
    </div>
  );
}
