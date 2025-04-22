"use client";
import DelegadoTable from "@/src/app/components/delegados/TableDelegados";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonDelegadoList from "@/src/app/components/skeletons/SkeletonDelegadoList";
import { searchFieldDelegados } from "@/src/app/constants/searchFields";
import { useDelegados } from "@/src/app/hooks/Delegados/useDelegado";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { DelegadoListProps } from "../../types/Delegado";

export default function DelegadoList({
  onDelegadoChange,
  isModalOpen,
}: DelegadoListProps) {
  const { loading, handleDelete, delegados } = useDelegados();

  // Si 'delegados' cambia, asegúrate de que no se dispara un re-render infinito.
  const { filteredData, setQuery, setSearchField } = useFilter(
    delegados ?? [],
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
      />
    </div>
  );
}
