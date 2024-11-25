"use client";
import { TableMesaAyudaUser } from "@/app/components/mesaAyuda/TableMesaAyudaUser";
import SearchBar from "@/app/components/SearchBar";

import { searchFieldsMesaDeAyuda } from "@/app/constants/searchFields";
import { useMesaAyuda } from "@/app/hooks/MesaAyuda/useMesaAyuda";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface MesaDeAyudaListUserProps {
  shouldRefresh: boolean;
  onMesaDeAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function MesaDeAyudaListUser({
  isModalOpen,
}: MesaDeAyudaListUserProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { mesaAyuda, loading, currentPage, handlePageChange, totalPages } =
    useMesaAyuda(refreshKey > 0);

  const { setSearchField, setQuery, filteredData } = useFilter(
    mesaAyuda,
    "nombres_apellidos"
  );

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading && !isModalOpen) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Mesa de Ayuda
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsMesaDeAyuda}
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
          <RefreshCcw size={16} />
        </button>
      </div>

      <TableMesaAyudaUser
        mesaDeAyuda={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
