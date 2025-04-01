"use client";
import CursosTable from "@/src/app/components/cursos/TableCursos";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonCursos from "@/src/app/components/skeletons/SkeletonCursos";
import { relatedFieldsCursos } from "@/src/app/constants/relatedFields";
import { searchFieldsCursos } from "@/src/app/constants/searchFields";
import { useCursos } from "@/src/app/hooks/Cursos/useCursos";
import useFilter from "@/src/app/hooks/Filtros/useFilter";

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
  const { cursos, loading, handleDelete } = useCursos(shouldRefresh);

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
      />
    </div>
  );
}
