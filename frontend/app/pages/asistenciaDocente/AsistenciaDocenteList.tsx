"use client";
import { TableRegistroAsistenciaDocente } from "@/app/components/asistenciaDocente/TableAsistenciaDocente";
import SearchBar from "@/app/components/SearchBar";
import { searchFieldRegistroAsistenciaDocente } from "@/app/constants/searchFields";
import { useAsistenciaDocente } from "@/app/hooks/AsistenciaDocente/useAsistenciaDocente";
import useFilter from "@/app/hooks/Filtros/useFilter";

interface RegistroAsistenciaDocenteListProps {
  shouldRefresh: boolean;
  onAsistenciaDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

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
