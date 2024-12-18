"use client";

import { TableDocentes } from "@/src/app/components/docentes/TableDocentes";
import SearchBar from "@/src/app/components/SearchBar";
import SkeletonDocentes from "@/src/app/components/skeletons/SkeletonDocentes";
import { searchFieldsDocentes } from "@/src/app/constants/searchFields";
import { useDocentes } from "@/src/app/hooks/Docentes/useDocentes";
import useFilter from "@/src/app/hooks/Filtros/useFilter";

interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function DocenteList({
  shouldRefresh,
  onDocenteChange,
  isModalOpen,
}: DocenteListProps) {
  const { docentes, loading, handleDelete } = useDocentes(shouldRefresh);

  const { setSearchField, setQuery, filteredData } = useFilter(
    docentes,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonDocentes />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Docentes</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldsDocentes}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableDocentes
        docentes={filteredData}
        onDocenteChange={onDocenteChange}
        handleDelete={handleDelete}
        // currentPage={currentPage}
        // totalPages={totalPages}
        // handlePageChange={handlePageChange}
      />
    </div>
  );
}
