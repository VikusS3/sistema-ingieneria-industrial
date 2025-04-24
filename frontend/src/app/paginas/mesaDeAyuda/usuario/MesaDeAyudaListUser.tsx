"use client";
import { TableMesaAyudaUser } from "@/src/app/components/mesaAyuda/TableMesaAyudaUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import { searchFieldsMesaDeAyuda } from "@/src/app/constants/searchFields";
import { useMesaAyuda } from "@/src/app/hooks/MesaAyuda/useMesaAyuda";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { MesaDeAyudaListUserProps } from "@/src/app/types";

export default function MesaDeAyudaListUser({
  isModalOpen,
}: MesaDeAyudaListUserProps) {
  const { mesaAyuda, loading, refetchMesaAyuda } = useMesaAyuda();

  const { setSearchField, setQuery, filteredData } = useFilter(
    mesaAyuda,
    "nombres_apellidos"
  );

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
          onClick={() => refetchMesaAyuda()}
          type="button"
          aria-label="Refresh"
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      <TableMesaAyudaUser mesaDeAyuda={filteredData} />
    </div>
  );
}
