"use client";
import { TableSustentacionesUser } from "@/app/components/sustentaciones/TableSustentacionesUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonSustentaciones from "@/app/components/skeletons/SkeletonSustentaciones";
import { searchFieldsSustentaciones } from "@/app/constants/searchFields";
import { useSustentaciones } from "@/app/hooks/Sustentaciones/useSustentaciones";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useState } from "react";
import { RefreshCcw } from "lucide-react";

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
  const [refreshKey, setRefreshKey] = useState(0);
  const { sustentaciones, loading, handlePageChange, totalPages, currentPage } =
    useSustentaciones(refreshKey > 0 || shouldRefresh, onSustentacionChange);

  const { setSearchField, setQuery, filteredData } = useFilter(
    sustentaciones,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonSustentaciones />;
  }

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Sustentaciones
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsSustentaciones}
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

      <TableSustentacionesUser
        sustentaciones={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
