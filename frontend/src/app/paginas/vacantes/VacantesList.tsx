import VacantesCard from "@/src/app/components/vacantes/VacantesCard";
import SearchBar from "@/src/app/components/ui/SearchBar";
import { searchFieldsVacantes } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useVacantes } from "@/src/app/hooks/Vacantes/useVacantes";
import { VacantesListProps } from "@/src/app/types/Vacantes";
import SkeletonVacantesList from "@/src/app/components/skeletons/SkeletonVacantesList";

export default function VacantesList({
  shouldRefresh,
  onVacanteChange,
  isModalOpen,
}: VacantesListProps) {
  const { handleDelete, loading, vacantes } = useVacantes(shouldRefresh);

  const { filteredData, setQuery, setSearchField } = useFilter(
    vacantes,
    "programa"
  );

  if (loading && !isModalOpen) {
    return <SkeletonVacantesList />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Vacantes</h2>
      <SearchBar
        fields={searchFieldsVacantes}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <ul className="grid gap-10 justify-center items-center sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredData.map((vacante) => (
          <VacantesCard
            key={vacante.id}
            vacante={vacante}
            onVacanteChange={onVacanteChange}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
