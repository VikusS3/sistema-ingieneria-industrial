"use client";

import { TableDocentes } from "@/app/components/docentes/TableDocentes";
import SearchBar from "@/app/components/SearchBar";
import SkeletonDocentes from "@/app/components/skeletons/SkeletonDocentes";
import { searchFieldsDocentes } from "@/app/constants/searchFields";
import { useDocentes } from "@/app/hooks/Docentes/useDocentes";
import useFilter from "@/app/hooks/Filtros/useFilter";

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
  const {
    docentes,
    loading,
    handleDelete,
    currentPage,
    handlePageChange,
    totalPages,
  } = useDocentes(shouldRefresh, onDocenteChange);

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
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
