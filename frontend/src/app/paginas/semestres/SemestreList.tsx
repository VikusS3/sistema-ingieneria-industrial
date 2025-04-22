"use client";

import SearchBar from "@/src/app/components/ui/SearchBar";
import SemestreCard from "@/src/app/components/semestres/SemestreCard";
import SkeletonSemestre from "@/src/app/components/skeletons/SkeletonSemestre";
import { searchFieldsSemestres } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import { SemestreListProps } from "@/src/app/types/Semestre";

export default function SemestreList({
  shouldRefresh,
  onSemestreChange,
  isModalOpen,
}: SemestreListProps) {
  const { semestres, loading, handleDelete, refetchSemestres } =
    useSemestre(shouldRefresh);

  const { setQuery, filteredData, setSearchField } = useFilter(
    semestres,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonSemestre />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-indigo-700 mb-4">
          Lista de Semestres
        </h2>
        <button
          onClick={() => refetchSemestres()}
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-medium px-5 py-2.5 rounded-full shadow hover:bg-blue-700 transition duration-300"
        >
          🔄 Actualizar Lista
        </button>
      </div>

      <div className="max-w-xl mx-auto">
        <SearchBar
          fields={searchFieldsSemestres}
          onSearch={(field, searchQuery) => {
            setSearchField(field);
            setQuery(searchQuery);
          }}
        />
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredData.map((semestre) => (
          <SemestreCard
            key={semestre.id_semestre}
            semestre={semestre}
            onSemestreChange={onSemestreChange}
            handleDelete={handleDelete}
          />
        ))}
      </ul>

      {filteredData.length === 0 && (
        <p className="text-center text-gray-500 text-lg mt-6">
          No se encontraron semestres con los criterios de búsqueda.
        </p>
      )}
    </div>
  );
}
