"use client";
import CursosTable from "@/app/components/cursos/TableCursos";
import SearchBar from "@/app/components/SearchBar";
import SkeletonCursos from "@/app/components/skeletons/SkeletonCursos";
import { relatedFieldsCursos } from "@/app/constants/relatedFields";
import { searchFieldsCursos } from "@/app/constants/searchFields";
import { useCursos } from "@/app/hooks/Cursos/useCursos";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface CursosListProps {
  shouldRefresh: boolean;
  onCursoChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function CursosList({
  shouldRefresh,
  onCursoChange,
  isModalOpen,
}: CursosListProps) {
  const {
    cursos,
    loading,
    handleDelete,
    currentPage,
    handlePageChange,
    totalPages,
  } = useCursos(shouldRefresh, onCursoChange);

  const { filteredData, setSearchField, setQuery } = useFilter(
    cursos,
    "nombre",
    relatedFieldsCursos
  );

  if (loading && !isModalOpen) {
    return <SkeletonCursos />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Cursos</h2>
      <SearchBar
        fields={searchFieldsCursos}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <CursosTable
        cursos={filteredData}
        onCursoChange={onCursoChange}
        handleDelete={handleDelete}
        handlePageChange={handlePageChange}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </div>
  );
}
