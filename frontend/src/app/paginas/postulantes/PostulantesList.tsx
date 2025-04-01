"use client";

import SearchBar from "@/src/app/components/ui/SearchBar";
import { usePostulantes } from "@/src/app/hooks/Postulantes/usePostulantes";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { searchFieldsAlumnosInscritos } from "@/src/app/constants/searchFields";
import TableSkeletonAlumnosInscritos from "@/src/app/components/skeletons/SkeletonAlumnosInscritos";
import PostulantesTable from "@/src/app/components/alumnosInscritos/TableAlumnosInscritosUser";

interface AlumnosInscritosListProps {
  shouldRefresh: boolean;
}

export default function AlumnosInscritosList({}: AlumnosInscritosListProps) {
  const { alumnosInscritos, loading } = usePostulantes();
  const validData = Array.isArray(alumnosInscritos) ? alumnosInscritos : [];
  const { setSearchField, setQuery, filteredData } = useFilter(
    validData || [],
    "nro_documento"
  );

  if (loading) {
    return <TableSkeletonAlumnosInscritos />;
  }

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-4">Lista de Alumnos Inscritos</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldsAlumnosInscritos}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <PostulantesTable alumnosInscritos={filteredData} />
    </div>
  );
}
