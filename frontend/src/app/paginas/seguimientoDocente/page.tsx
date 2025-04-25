"use client";
import { BackToDashboard } from "../../components/backButtons/BackToDashboard";
import AuthGuard from "../../components/ui/AuthGuard";
import SearchBar from "../../components/ui/SearchBar";
import { relatedFieldsSeguimientoDocente } from "../../constants/relatedFields";
import { searchFieldSeguimientoDocente } from "../../constants/searchFields";
import useFilter from "../../hooks/Filtros/useFilter";
import { useSeguimientoDocente } from "../../hooks/SeguimientoDocente/useSeguimientoDocente";
import SeguimientoDocenteForm from "./SeguimientoDocenteForm";
import SeguimientoDocenteList from "./SeguimientoDocenteList";

export default function SeguimientoDocente() {
  const {
    error,
    isLoading,
    seguimientos,
    addSeguimiento,
    editClase,
    deleteSeguimientoRegistro,
    editRegistro,
    handleDownLoadSeguimientoDocentePdf,
  } = useSeguimientoDocente();

  const { filteredData, setQuery, setSearchField } = useFilter(
    seguimientos,
    "nombre",
    relatedFieldsSeguimientoDocente
  );

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-10">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8">
          {/* Encabezado */}
          <div className="mb-6 flex items-center justify-between">
            <BackToDashboard />
            <h1 className="text-3xl font-bold text-gray-800">
              📊 Seguimiento de Docentes
            </h1>
          </div>

          {/* Formulario */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-md mb-8">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              ➕ Agregar Seguimiento
            </h2>
            <SeguimientoDocenteForm
              addSeguimiento={addSeguimiento}
              loading={isLoading}
            />
          </div>

          {/* Barra de Búsqueda */}
          <div className="mb-6">
            <SearchBar
              fields={searchFieldSeguimientoDocente}
              onSearch={(field, searchQuery) => {
                setSearchField(field);
                setQuery(searchQuery);
              }}
            />
          </div>

          {/* Lista de Seguimientos */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-md">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              📌 Lista de Seguimientos
            </h2>
            <SeguimientoDocenteList
              loading={isLoading}
              seguimientos={filteredData}
              error={error}
              editClase={editClase}
              editarRegistro={editRegistro}
              deleteSeguimientoRegistro={deleteSeguimientoRegistro}
              handleDownLoadSeguimientoDocentePdf={
                handleDownLoadSeguimientoDocentePdf
              }
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
