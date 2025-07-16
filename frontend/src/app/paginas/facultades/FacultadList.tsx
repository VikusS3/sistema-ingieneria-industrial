"use client";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonCursos from "@/src/app/components/skeletons/SkeletonCursos";
import { searchFieldsFacultades } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useFacultades } from "@/src/app/hooks/Facultades/useFacultades";
import TableFacultades from "../../components/facultades/TableFacultades";

interface FacultadesListProps {
  shouldRefresh: boolean;
  onFacultadesChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function FacultadesList({
  onFacultadesChange,
  isModalOpen,
}: FacultadesListProps) {
  const { facultades, loading, handleDelete } = useFacultades();

  const { filteredData, setSearchField, setQuery } = useFilter(
    facultades,
    "unidad_posgrado"
  );

  if (loading && !isModalOpen) {
    return <SkeletonCursos />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Facultades</h2>
      <SearchBar
        fields={searchFieldsFacultades}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableFacultades
        facultades={filteredData}
        onFacultadesChange={onFacultadesChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
