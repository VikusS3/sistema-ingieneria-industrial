"use client";
import DelegadoTable from "@/app/components/delegados/TableDelegados";
import SearchBar from "@/app/components/SearchBar";
import SkeletonDelegadoList from "@/app/components/skeletons/SkeletonDelegadoList";
import { searchFieldDelegados } from "@/app/constants/searchFields";
import { useDelegados } from "@/app/hooks/Delegados/useDelegado";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface DelegadoListProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function DelegadoList({
  shouldRefresh,
  onDelegadoChange,
  isModalOpen,
}: DelegadoListProps) {
  const {
    delegados,
    loading,
    handleDelete,
    currentPage,
    handlePageChange,
    totalPages,
  } = useDelegados(shouldRefresh, onDelegadoChange);
  const { filteredData, setQuery, setSearchField } = useFilter(
    delegados,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonDelegadoList />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Delegados</h2>

      {/* Buscador */}
      <SearchBar
        fields={searchFieldDelegados}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <DelegadoTable
        delegados={filteredData}
        onDelegadoChange={onDelegadoChange}
        handleDelete={handleDelete}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
