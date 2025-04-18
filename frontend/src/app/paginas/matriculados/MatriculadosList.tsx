"use client";

import SearchBar from "@/src/app/components/ui/SearchBar";
import { useMatriculados } from "@/src/app/hooks/Matriculados/useMatriculados";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { searchFieldAlumnosMatriculados } from "@/src/app/constants/searchFields";
import TableSkeletonAlumnosInscritos from "@/src/app/components/skeletons/SkeletonAlumnosInscritos";
import MatriculadosTable from "../../components/matriculados/TableMatriculados";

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
    "codigo_sm"
  );

  if (loading) {
    return <TableSkeletonAlumnosInscritos />;
  }

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-4">Lista de Alumnos Matriculados</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldAlumnosMatriculados}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <MatriculadosTable alumnosMatriculados={filteredData} />
    </div>
  );
}
