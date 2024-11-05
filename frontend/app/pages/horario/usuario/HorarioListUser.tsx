"use client";
import { TableHorario } from "@/app/components/horarios/TableHorario";
import { TableHorarioUser } from "@/app/components/horarios/TableHorarioUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";
import { relatedFieldsHorarios } from "@/app/constants/relatedFields";
import { searchFieldsHorarios } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useHorarios } from "@/app/hooks/Horario/useHorario";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function HorarioListUser({
  shouldRefresh,
  onHorarioChange,
}: HorarioListProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { loading, horarios, currentPage, handlePageChange, totalPages } =
    useHorarios(refreshKey > 0, onHorarioChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    horarios,
    "hora_inicio",
    relatedFieldsHorarios
  );

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading) {
    return <SkeletonHorario />;
  }
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Horarios
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsHorarios}
          onSearch={(field, searchQuery) => {
            setSearchField(field);
            setQuery(searchQuery);
          }}
        />
      </div>

      <div className=" mb-4  ">
        <button
          onClick={handleRefresh}
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw />
          Actualizar
        </button>
      </div>

      <TableHorarioUser
        horarios={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
