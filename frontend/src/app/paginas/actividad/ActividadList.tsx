"use client";
import { TableActividad } from "../../components/actividad/TableActividad";
import SearchBar from "../../components/SearchBar";
import { searchFieldsActividades } from "../../constants/searchFields";
import useFilter from "../../hooks/Filtros/useFilter";
import { useActividad } from "../../hooks/Actividad/useActividad";
import { ActividadListProps } from "../../types";

export default function ActividadList({
  shouldRefresh,
  onActividadChange,
  isModalOpen,
}: ActividadListProps) {
  const { handleDelete, loading, actividades, error } =
    useActividad(shouldRefresh);

  const { filteredData, setQuery, setSearchField } = useFilter(
    actividades,
    "nombre_empleado"
  );
  if (loading && !isModalOpen) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Actividades</h2>
      {error && <div>Error al cargar las actividades</div>}
      <SearchBar
        fields={searchFieldsActividades}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableActividad
        actividades={filteredData}
        onActividadChange={onActividadChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
