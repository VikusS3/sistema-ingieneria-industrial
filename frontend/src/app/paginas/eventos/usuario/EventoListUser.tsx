"use client";
//desabilitar ESLint para variables no utilizadas
/* eslint-disable no-unused-vars */
import { TableEventosUser } from "@/src/app/components/eventos/TableEventosUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonEventos from "@/src/app/components/skeletons/SkeletonEventos";
import { searchFieldEventos } from "@/src/app/constants/searchFields";
import { useEventos } from "@/src/app/hooks/Eventos/useEventos";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";

export default function EventoListUser() {
  const { eventos, loading, refetchEventos } = useEventos();

  const { setSearchField, setQuery, filteredData } = useFilter(
    eventos,
    "nombre"
  );

  if (loading) {
    return <SkeletonEventos />;
  }
  const handleRefresh = () => {
    refetchEventos();
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Eventos
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldEventos}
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
          <RefreshCcw size={20} />
        </button>
      </div>

      <TableEventosUser eventos={filteredData} />
    </div>
  );
}
