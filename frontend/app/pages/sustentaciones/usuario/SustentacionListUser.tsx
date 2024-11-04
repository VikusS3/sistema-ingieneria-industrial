"use client";
import { TableSustentacionesUser } from "@/app/components/sustentaciones/TableSustentacionesUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonSustentaciones from "@/app/components/skeletons/SkeletonSustentaciones";
import { searchFieldsSustentaciones } from "@/app/constants/searchFields";
import { useSustentaciones } from "@/app/hooks/Sustentaciones/useSustentaciones";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface SustentacionListProps {
  shouldRefresh: boolean;
  onSustentacionChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function SustentacionListUser({
  shouldRefresh,
  onSustentacionChange,
  isModalOpen,
}: SustentacionListProps) {
  const { sustentaciones, loading, handlePageChange, totalPages, currentPage } =
    useSustentaciones(shouldRefresh, onSustentacionChange);

  const { setSearchField, setQuery, filteredData } = useFilter(
    sustentaciones,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonSustentaciones />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Sustentaciones</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldsSustentaciones}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableSustentacionesUser
        sustentaciones={filteredData}
        handlePageChange={handlePageChange}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </div>
  );
}
