"use client";

import SearchBar from "@/src/app/components/SearchBar";

import SemestreCardUser from "@/src/app/components/semestres/SemestreCardUser";
import SkeletonSemestre from "@/src/app/components/skeletons/SkeletonSemestre";
import { searchFieldsSemestres } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";

interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
}

export default function SemestreListUser({ shouldRefresh }: SemestreListProps) {
  const { semestres, loading } = useSemestre(shouldRefresh);

  const { setQuery, filteredData, setSearchField } = useFilter(
    semestres,
    "nombre"
  );

  if (loading) {
    return <SkeletonSemestre />;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Lista de Semestres
      </h2>
      <SearchBar
        fields={searchFieldsSemestres}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredData.map((semestre) => (
          <SemestreCardUser key={semestre.id_semestre} semestre={semestre} />
        ))}
      </ul>
    </div>
  );
}
