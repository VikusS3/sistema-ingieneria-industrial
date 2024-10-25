"use client";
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
  const { delegados, loading, handleDelete } = useDelegados(
    shouldRefresh,
    onDelegadoChange
  );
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
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Nombre</th>
              <th className="py-3 px-6 text-left">DNI</th>
              <th className="py-3 px-6 text-left">Teléfono</th>
              <th className="py-3 px-6 text-left">Semestre</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {filteredData.map((delegado) => (
              <tr
                key={delegado.id_delegado}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-left">{delegado.nombre}</td>
                <td className="py-3 px-6 text-left">{delegado.dni}</td>
                <td className="py-3 px-6 text-left">{delegado.telefono}</td>
                <td className="py-3 px-6 text-left">{delegado.semestre}</td>
                <td className="py-3 px-6 text-left">{delegado.email}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center space-x-4">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      onClick={() => onDelegadoChange(delegado.id_delegado)}
                    >
                      Editar
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(delegado.id_delegado)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
