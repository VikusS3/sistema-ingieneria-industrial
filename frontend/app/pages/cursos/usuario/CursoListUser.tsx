"use client";
import CursosTableUser from "@/app/components/cursos/TableCursosUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonCursos from "@/app/components/skeletons/SkeletonCursos";
import { relatedFieldsCursos } from "@/app/constants/relatedFields";
import { searchFieldsCursos } from "@/app/constants/searchFields";
import { useCursos } from "@/app/hooks/Cursos/useCursos";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface CursosListProps {
  shouldRefresh: boolean;
  onCursoChange: (id?: number) => void;
}

export default function CursoListUser({
  shouldRefresh,
  onCursoChange,
}: CursosListProps) {
  const { cursos, loading, currentPage, handlePageChange, totalPages } =
    useCursos(shouldRefresh, onCursoChange);
  const { filteredData, setSearchField, setQuery } = useFilter(
    cursos,
    "nombre",
    relatedFieldsCursos
  );

  if (loading) {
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
      <CursosTableUser
        cursos={filteredData}
        handlePageChange={handlePageChange}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </div>
  );
}
