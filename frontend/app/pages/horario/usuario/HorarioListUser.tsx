"use client";
import { TableHorario } from "@/app/components/horarios/TableHorario";
import { TableHorarioUser } from "@/app/components/horarios/TableHorarioUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";
import { relatedFieldsHorarios } from "@/app/constants/relatedFields";
import { searchFieldsHorarios } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useHorarios } from "@/app/hooks/Horario/useHorario";

interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function HorarioListUser({
  shouldRefresh,
  onHorarioChange,
}: HorarioListProps) {
  const { loading, horarios, currentPage, handlePageChange, totalPages } =
    useHorarios(shouldRefresh, onHorarioChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    horarios,
    "hora_inicio",
    relatedFieldsHorarios
  );

  if (loading) {
    return <SkeletonHorario />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Horarios</h2>
      <SearchBar
        fields={searchFieldsHorarios}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <TableHorarioUser
        horarios={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
