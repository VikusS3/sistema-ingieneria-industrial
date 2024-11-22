"use client";

import { TableMesaAyuda } from "@/app/components/mesaAyuda/TableMesaAyuda";
import SearchBar from "@/app/components/SearchBar";

import { searchFieldsMesaDeAyuda } from "@/app/constants/searchFields";
import { useMesaAyuda } from "@/app/hooks/MesaAyuda/useMesaAyuda";
import useFilter from "@/app/hooks/Filtros/useFilter";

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
  const {
    mesaAyuda,
    loading,
    handleDelete,
    currentPage,
    handlePageChange,
    totalPages,
  } = useMesaAyuda(shouldRefresh);

  const { setSearchField, setQuery, filteredData } = useFilter(
    mesaAyuda,
    "nombres_apellidos"
  );

  if (loading && !isModalOpen) {
    return <p>Cargando...</p>;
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
      <TableMesaAyuda
        mesaDeAyuda={filteredData}
        onMesaDeAyudaChange={onMesaAyudaChange}
        handleDelete={handleDelete}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
