"use client";
import SearchBar from "../../components/SearchBar";
import { relatedFieldsSeguimientoDocente } from "../../constants/relatedFields";
import { searchFieldSeguimientoDocente } from "../../constants/searchFields";
import useFilter from "../../hooks/Filtros/useFilter";
import { useSeguimientoDocente } from "../../hooks/SeguimientoDocente/useSeguimientoDocente";
import SeguimientoDocenteForm from "./SeguimientoDocenteForm";
import SeguimientoDocenteList from "./SeguimientoDocenteList";

export default function SeguimientoDocente() {
  const {
    loading,
    error,
    seguimientos,
    addSeguimiento,
    editClase,
    deleteSeguimientoRegistro,
  } = useSeguimientoDocente();

  const { filteredData, setQuery, setSearchField } = useFilter(
    seguimientos,
    "nombre",
    relatedFieldsSeguimientoDocente
  );
  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Seguimiento de Docentes</h1>
      <SeguimientoDocenteForm
        addSeguimiento={addSeguimiento}
        loading={loading}
      />

      <SearchBar
        fields={searchFieldSeguimientoDocente}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <SeguimientoDocenteList
        loading={loading}
        error={error}
        seguimientos={filteredData}
        editClase={editClase}
        deleteSeguimientoRegistro={deleteSeguimientoRegistro}
      />
    </div>
  );
}
