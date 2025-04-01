// frontend/app/components/AulaList.tsx
"use client";

import AulaCardUser from "@/src/app/components/aulas/AulaCardUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonAulaList from "@/src/app/components/skeletons/SkeletonAulaList";
import { searchFieldsAulas } from "@/src/app/constants/searchFields";
import { useAulas } from "@/src/app/hooks/Aulas/useAulas";
import useFilter from "@/src/app/hooks/Filtros/useFilter";

interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
}

export default function AulaListUser({ shouldRefresh }: AulaListProps) {
  const { aulas, loading } = useAulas(shouldRefresh);

  const { filteredData, setSearchField, setQuery } = useFilter(aulas, "nombre");

  // Evitamos mostrar el loading si el modal está abierto
  if (loading) {
    return <SkeletonAulaList />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas</h2>
      <SearchBar
        fields={searchFieldsAulas}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <ul className="flex flex-row gap-10 justify-center items-center">
        {filteredData.map((aula) => (
          <AulaCardUser key={aula.id_aula} aula={aula} />
        ))}
      </ul>
    </div>
  );
}
