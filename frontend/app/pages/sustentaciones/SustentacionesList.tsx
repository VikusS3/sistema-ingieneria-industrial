"use client";
import { TableSustentaciones } from "@/app/components/sustentaciones/TableSustentaciones";
import SearchBar from "@/app/components/SearchBar";
import { relatedFieldsSustentaciones } from "@/app/constants/relatedFields";
import { searchFieldsSustentaciones } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useSustentaciones } from "@/app/hooks/Sustentaciones/useSustentaciones";
import SkeletonSustentaciones from "@/app/components/skeletons/SkeletonSustentaciones";

interface SustentacionesListProps {
  shouldRefresh: boolean;
  onSustentacionChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function SustentacionesList({
  shouldRefresh,
  onSustentacionChange,
  isModalOpen,
}: SustentacionesListProps) {
  const {
    handleDelete,
    loading,
    sustentaciones,
    handlePageChange,
    totalPages,
    currentPage,
  } = useSustentaciones(shouldRefresh, onSustentacionChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    sustentaciones,
    "nombre_sustentador",
    relatedFieldsSustentaciones
  );

  if (loading && !isModalOpen) {
    return <SkeletonSustentaciones />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Sustentaciones</h2>
      <SearchBar
        fields={searchFieldsSustentaciones}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <TableSustentaciones
        sustentaciones={filteredData}
        onSustentacionChange={onSustentacionChange}
        handleDelete={handleDelete}
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
