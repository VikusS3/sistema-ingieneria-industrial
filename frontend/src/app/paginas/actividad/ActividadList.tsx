"use client";
import { TableActividad } from "../../components/actividad/TableActividad";
import SearchBar from "../../components/ui/SearchBar";
import { searchFieldsActividades } from "../../constants/searchFields";
import useFilter from "../../hooks/Filtros/useFilter";
import { useActividad } from "../../hooks/Actividad/useActividad";
import { ActividadListProps } from "../../types/Actividad";
import useReporteActividad from "../../hooks/Actividad/useReporteActividad";
import { Loading } from "../../components/ui/Loading";

export default function ActividadList({
  onActividadChange,
  isModalOpen,
}: ActividadListProps) {
  const { handleDelete, loading, actividades } = useActividad();
  const { handleDownloadFichaEvidencia } = useReporteActividad();
  const { filteredData, setQuery, setSearchField } = useFilter(
    actividades,
    "nombre_empleado"
  );
  if (loading && !isModalOpen) {
    return <Loading size="lg" message="Cargando actividades..." />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Actividades</h2>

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
        handleDownloadFichaEvidencia={handleDownloadFichaEvidencia}
      />
    </div>
  );
}
