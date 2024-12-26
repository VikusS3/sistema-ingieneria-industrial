"use client";
import { TableSustentaciones } from "@/src/app/components/sustentaciones/TableSustentaciones";
import SearchBar from "@/src/app/components/SearchBar";
import { relatedFieldsSustentaciones } from "@/src/app/constants/relatedFields";
import { searchFieldsSustentaciones } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useSustentaciones } from "@/src/app/hooks/Sustentaciones/useSustentaciones";
import SkeletonSustentaciones from "@/src/app/components/skeletons/SkeletonSustentaciones";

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
  const { handleDelete, loading, sustentaciones } =
    useSustentaciones(shouldRefresh);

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
      />
    </div>
  );
}
