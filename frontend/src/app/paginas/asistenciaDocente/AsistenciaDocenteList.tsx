"use client";
import { TableRegistroAsistenciaDocente } from "@/src/app/components/asistenciaDocente/TableAsistenciaDocente";
import SearchBar from "@/src/app/components/ui/SearchBar";
import { searchFieldRegistroAsistenciaDocente } from "@/src/app/constants/searchFields";
import { useAsistenciaDocente } from "@/src/app/hooks/AsistenciaDocente/useAsistenciaDocente";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RegistroAsistenciaDocenteListProps } from "../../types";

export default function RegistroAsistenciaDocenteList({
  shouldRefresh,
  onAsistenciaDocenteChange,
  isModalOpen,
}: RegistroAsistenciaDocenteListProps) {
  const { registroHorario, loading } = useAsistenciaDocente(shouldRefresh);

  const { setSearchField, setQuery, filteredData } = useFilter(
    registroHorario,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Asistencia Docente</h2>
      <SearchBar
        fields={searchFieldRegistroAsistenciaDocente}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableRegistroAsistenciaDocente
        registroHorarios={filteredData}
        onRegistroHorarioChange={onAsistenciaDocenteChange}
        handleDelete={onAsistenciaDocenteChange}
      />
    </div>
  );
}
