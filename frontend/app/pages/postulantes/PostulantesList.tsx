"use client";
import { TableAlumnosInscritos } from "@/app/components/alumnosInscritos/TableAlumnosInscritos";
import SearchBar from "@/app/components/SearchBar";
import { usePostulantes } from "@/app/hooks/Postulantes/usePostulantes";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { searchFieldsAlumnosInscritos } from "@/app/constants/searchFields";
import TableSkeletonAlumnosInscritos from "@/app/components/skeletons/SkeletonAlumnosInscritos";

interface AlumnosInscritosListProps {
  shouldRefresh: boolean;
}

export default function AlumnosInscritosList({}: AlumnosInscritosListProps) {
  const {
    alumnosInscritos,
    loading,
    currentPage,
    totalPages,
    handlePageChange,
  } = usePostulantes();
  const { setSearchField, setQuery, filteredData } = useFilter(
    alumnosInscritos,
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
      <TableAlumnosInscritos
        alumnosInscritos={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
