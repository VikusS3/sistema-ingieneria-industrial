"use client";

import { TableMesaAyuda } from "@/app/components/mesaAyuda/TableMesaAyuda";
import SearchBar from "@/app/components/SearchBar";

import { searchFieldsMesaDeAyuda } from "@/app/constants/searchFields";
import { useMesaAyuda } from "@/app/hooks/MesaAyuda/useMesaAyuda";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useState } from "react";
import { RefreshCcw } from "lucide-react";
import SkeletonMesaDeAyuda from "@/app/components/skeletons/SkeletonMesaDeAyuda";

interface MesaAyudaListProps {
  shouldRefresh: boolean;
  onMesaAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function MesaAyudaList({
  shouldRefresh,
  onMesaAyudaChange,
  isModalOpen,
}: MesaAyudaListProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const {
    mesaAyuda,
    loading,
    handleDelete,
    currentPage,
    handlePageChange,
    totalPages,
    handleDownloadFichaTecnica,
  } = useMesaAyuda(shouldRefresh);

  const { setSearchField, setQuery, filteredData } = useFilter(
    mesaAyuda,
    "nombres_apellidos"
  );

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading && !isModalOpen) {
    return <SkeletonMesaDeAyuda />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Mesa de Ayuda</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldsMesaDeAyuda}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <div className=" mb-4  ">
        <button
          onClick={handleRefresh}
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw size={16} />
        </button>
      </div>
      <TableMesaAyuda
        mesaDeAyuda={filteredData}
        onMesaDeAyudaChange={onMesaAyudaChange}
        handleDelete={handleDelete}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
        handleDownloadFichaTecnica={handleDownloadFichaTecnica}
      />
    </div>
  );
}
