//pagina solo para visualizar las aulas

// frontend/app/components/AulaList.tsx
"use client";
import AulaCard from "@/app/components/aulas/AulaCard";
import SearchBar from "@/app/components/SearchBar";
import SkeletonAulaList from "@/app/components/skeletons/SkeletonAulaList";
import { searchFieldsAulas } from "@/app/constants/searchFields";
import { useAulas } from "@/app/hooks/Aulas/useAulas";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean; // Nuevo prop para saber si el modal está abierto
}

export default function Page({
  shouldRefresh,
  onAulaChange,
  isModalOpen, // Recibimos el nuevo prop
}: AulaListProps) {
  const { aulas, loading, handleDelete } = useAulas(
    shouldRefresh,
    onAulaChange
  );

  const { filteredData, setSearchField, setQuery } = useFilter(aulas, "nombre");

  // Evitamos mostrar el loading si el modal está abierto
  if (loading && !isModalOpen) {
    return <SkeletonAulaList />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas- Usuari</h2>
      <SearchBar
        fields={searchFieldsAulas}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <ul className="flex flex-row gap-10 justify-center items-center">
        {filteredData.map((aula) => (
          <AulaCard
            key={aula.id_aula}
            aula={aula}
            onAulaChange={onAulaChange}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
