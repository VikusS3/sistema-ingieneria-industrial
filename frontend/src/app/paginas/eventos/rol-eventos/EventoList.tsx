"use client";
import { TableEventos } from "@/src/app/components/eventos/TableEventos";
import SearchBar from "@/src/app/components/SearchBar";

import SkeletonTableEventos from "@/src/app/components/skeletons/SkeletonEventos";
import { searchFieldEventos } from "@/src/app/constants/searchFields";
import { useEventos } from "@/src/app/hooks/Eventos/useEventos";
import useFilter from "@/src/app/hooks/Filtros/useFilter";

interface EventoListProps {
  shouldRefresh: boolean;
  onEventoChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function EventoList({
  shouldRefresh,
  onEventoChange,
  isModalOpen,
}: EventoListProps) {
  const { eventos, loading, handleDelete } = useEventos(shouldRefresh);

  const { setSearchField, setQuery, filteredData } = useFilter(
    eventos,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonTableEventos />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Eventos</h2>
      {/*Buscador*/}
      <SearchBar
        fields={searchFieldEventos}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableEventos
        eventos={filteredData}
        onEventoChange={onEventoChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
