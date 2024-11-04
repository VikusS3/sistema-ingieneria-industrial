import CursosTableUser from "@/app/components/cursos/TableCursosUser";
import DelegadoTableUser from "@/app/components/delegados/TableDelagadosUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonDelegadoList from "@/app/components/skeletons/SkeletonDelegadoList";
import { searchFieldDelegados } from "@/app/constants/searchFields";
import { useDelegados } from "@/app/hooks/Delegados/useDelegado";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface DelegadoListUserProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
}

export default function DelegadoListUser({
  shouldRefresh,
  onDelegadoChange,
}: DelegadoListUserProps) {
  const { delegados, loading, currentPage, handlePageChange, totalPages } =
    useDelegados(shouldRefresh, onDelegadoChange);
  const { filteredData, setQuery, setSearchField } = useFilter(
    delegados,
    "nombre"
  );

  if (loading) {
    return <SkeletonDelegadoList />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Cursos</h2>
      <SearchBar
        fields={searchFieldDelegados}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <DelegadoTableUser
        delegados={filteredData}
        handlePageChange={handlePageChange}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </div>
  );
}
