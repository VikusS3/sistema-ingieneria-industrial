import ProgramaCardUser from "@/src/app/components/programas/ProgramaCardUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonProgramaList from "@/src/app/components/skeletons/SkeletonProgramaList";
import { searchFieldsProgramas } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useProgramas } from "@/src/app/hooks/Programas/useProgramas";

interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
}

export default function ProgramaListUser({ shouldRefresh }: ProgramaListProps) {
  const { loading, programas } = useProgramas(shouldRefresh);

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
      <ul className="grid gap-10 justify-center items-center sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredData.map((programa) => (
          <ProgramaCardUser key={programa.id_programa} programa={programa} />
        ))}
      </ul>
    </div>
  );
}
