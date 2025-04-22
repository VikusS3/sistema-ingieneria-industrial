"use client";

import SearchBar from "@/src/app/components/ui/SearchBar";
import { useMatriculados } from "@/src/app/hooks/Matriculados/useMatriculados";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { searchFieldAlumnosMatriculados } from "@/src/app/constants/searchFields";
import TableSkeletonAlumnosInscritos from "@/src/app/components/skeletons/SkeletonAlumnosInscritos";
import MatriculadosTable from "../../components/matriculados/TableMatriculados";
import { useCallback } from "react";
import { relatedFieldsMatriculados } from "../../constants/relatedFields";

interface AlumnosMatriculadosListProps {
  shouldRefresh: boolean;
}

export default function AlumnosMatriculadosList({}: AlumnosMatriculadosListProps) {
  const { alumnosMatriculados, loading } = useMatriculados();
  const validData = Array.isArray(alumnosMatriculados)
    ? alumnosMatriculados
    : [];

  const { setSearchField, setQuery, filteredData } = useFilter(
    validData || [],
    "codigo_sm",
    relatedFieldsMatriculados
  );

  // ✅ Evita que la función se recree en cada render
  const handleSearch = useCallback(
    (field: string, searchQuery: string) => {
      setSearchField(field);
      setQuery(searchQuery);
    },
    [setSearchField, setQuery]
  );

  if (loading) {
    return <TableSkeletonAlumnosInscritos />;
  }

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-4">Lista de Alumnos Matriculados</h2>

      <SearchBar
        fields={searchFieldAlumnosMatriculados}
        onSearch={handleSearch} // ✅ Aquí ya está memorizado
      />

      <MatriculadosTable alumnosMatriculados={filteredData} />
    </div>
  );
}
