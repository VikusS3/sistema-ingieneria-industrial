"use client";
import { BackToDashboard } from "../../components/backButtons/BackToDashboard";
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
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <div className="mb-8">
          <BackToDashboard />
        </div>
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
    </div>
  );
}
