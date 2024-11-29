"use client";

import SearchBar from "@/app/components/SearchBar";
import { usePostulantes } from "@/app/hooks/Postulantes/usePostulantes";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { searchFieldsAlumnosInscritos } from "@/app/constants/searchFields";
import TableSkeletonAlumnosInscritos from "@/app/components/skeletons/SkeletonAlumnosInscritos";
import PostulantesTable from "@/app/components/alumnosInscritos/TableAlumnosInscritosUser";

interface AlumnosInscritosListProps {
  shouldRefresh: boolean;
}

export default function AlumnosInscritosList({}: AlumnosInscritosListProps) {
  const {
    alumnosInscritos,
    loading,
    // currentPage,
    // totalPages,
    // handlePageChange,
  } = usePostulantes();
  const validData = Array.isArray(alumnosInscritos) ? alumnosInscritos : [];
  const { setSearchField, setQuery, filteredData } = useFilter(
    validData,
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
      {/* <TableAlumnosInscritos
        alumnosInscritos={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      /> */}

      <PostulantesTable alumnosInscritos={filteredData} />
    </div>
  );
}
