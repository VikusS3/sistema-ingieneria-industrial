import ProgramaCard from "@/app/components/programas/ProgramaCard";
import ProgramaCardUser from "@/app/components/programas/ProgramaCardUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonProgramaList from "@/app/components/skeletons/SkeletonProgramaList";
import { searchFieldsProgramas } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useProgramas } from "@/app/hooks/Programas/useProgramas";

interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
}

export default function ProgramaListUser({
  shouldRefresh,
  onProgramaChange,
}: ProgramaListProps) {
  const { loading, programas } = useProgramas(shouldRefresh, onProgramaChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    programas,
    "nombre"
  );

  if (loading) {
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
      <ul className="flex flex-row gap-10 justify-center items-center">
        {filteredData.map((programa) => (
          <ProgramaCardUser key={programa.id_programa} programa={programa} />
        ))}
      </ul>
    </div>
  );
}
