import ProgramaCard from "@/app/components/programas/ProgramaCard";
import SearchBar from "@/app/components/SearchBar";
import SkeletonProgramaList from "@/app/components/skeletons/SkeletonProgramaList";
import { searchFieldsProgramas } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useProgramas } from "@/app/hooks/Programas/useProgramas";

interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function ProgramaList({
  shouldRefresh,
  onProgramaChange,
  isModalOpen,
}: ProgramaListProps) {
  const { handleDelete, loading, programas } = useProgramas(
    shouldRefresh,
    onProgramaChange
  );

  const { filteredData, setQuery, setSearchField } = useFilter(
    programas,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonProgramaList />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Programas</h2>
      <SearchBar
        fields={searchFieldsProgramas}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <ul className="grid gap-10 justify-center items-center sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredData.map((programa) => (
          <ProgramaCard
            key={programa.id_programa}
            programa={programa}
            onProgramaChange={onProgramaChange}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
