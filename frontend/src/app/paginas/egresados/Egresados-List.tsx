"use client";

import TableSkeletonAlumnosInscritos from "@/src/app/components/skeletons/SkeletonAlumnosInscritos";

import EgresadosTable from "../../components/egresados/EgresadosTable";
import SearchBar from "../../components/ui/SearchBar";
import { searchFieldsEgresados } from "../../constants/searchFields";
import { useEgresados } from "../../hooks/Egresados/useEgresados";
import useFilter from "../../hooks/Filtros/useFilter";

interface EgresadosListProps {
  shouldRefresh: boolean;
}

export default function EgresadosList({}: EgresadosListProps) {
  const { Egresados, loading } = useEgresados();

  const validData = Array.isArray(Egresados) ? Egresados : [];
  const { setSearchField, setQuery, filteredData } = useFilter(
    validData || [],
    "ape_paterno"
  );

  if (loading) {
    return <TableSkeletonAlumnosInscritos />;
  }

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-4">Lista de Egresados</h2>

      <SearchBar
        fields={searchFieldsEgresados}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <EgresadosTable egresados={filteredData} />
    </div>
  );
}
