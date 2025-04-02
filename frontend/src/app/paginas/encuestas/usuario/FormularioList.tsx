"use client";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonFormularios from "@/src/app/components/skeletons/SkeletonFormularios";
import { searchFieldFormularios } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useFormularios } from "@/src/app/hooks/Formularios/useFormulario";
import FormularioTableUsuario from "@/src/app/components/formularios/TableFormularioUser";

interface FormularioListProps {
  shouldRefresh: boolean;
  onFormularioChange: (id?: number) => void;
}

export default function FormularioListUser({
  shouldRefresh,
  onFormularioChange,
}: FormularioListProps) {
  const { formularios, loading, handleDelete } = useFormularios(shouldRefresh);
  const { filteredData, setQuery, setSearchField } = useFilter(
    formularios,
    "nombre"
  );

  if (loading) {
    return <SkeletonFormularios />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Formularios</h2>

      <SearchBar
        fields={searchFieldFormularios}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <FormularioTableUsuario
        formularios={filteredData}
        onFormularioChange={onFormularioChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
