"use client";
import { TableHorario } from "@/src/app/components/horarios/TableHorario";
import SearchBar from "@/src/app/components/SearchBar";
import SkeletonHorario from "@/src/app/components/skeletons/SkeletonHorario";
import { relatedFieldsHorarios } from "@/src/app/constants/relatedFields";
import { searchFieldsHorarios } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useHorarios } from "@/src/app/hooks/Horario/useHorario";

interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function HorarioList({
  shouldRefresh,
  onHorarioChange,
  isModalOpen,
}: HorarioListProps) {
  const { handleDelete, loading, horarios } = useHorarios(shouldRefresh);

  const { filteredData, setQuery, setSearchField } = useFilter(
    horarios,
    "hora_inicio",
    relatedFieldsHorarios
  );

  if (loading && !isModalOpen) {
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

      <TableHorario
        horarios={filteredData}
        onHorarioChange={onHorarioChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
