"use client";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { useNavigateTo } from "../../utils/navigationUtils";
import Select from "react-select";
import { useEgresados } from "../../hooks/Egresados/useEgresados";
import { ChartArea, RefreshCcw, Trash2 } from "lucide-react";
import { useProgramas } from "../../hooks/Programas/useProgramas";
import EgresadosList from "./Egresados-List";
import { useSemestre } from "../../hooks/Semestre/useSemestre";
import { useState } from "react";

const Page: React.FC = () => {
  const {
    handleFileChange,
    handleSubmit,
    setMaestria,
    maestria,
    loading,
    refetchAlumnosEgresados,
    deleteEgresadosData,
    setSemestre,
    semestre,
  } = useEgresados();
  const { programas } = useProgramas();
  const { semestres } = useSemestre();

  const [deleteMaestria, setDeleteMaestria] = useState<string>("");

  const { navigateTo } = useNavigateTo();
  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/egresados");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[82rem] mx-auto bg-white shadow-xl rounded-xl p-8">
          {/* Volver al dashboard */}
          <div className="mb-8">
            <BackToDashboard />
          </div>

          {/* Título y botón de estadísticas */}
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-bold text-gray-800">
              Gestión de Egresados
            </h1>
            <button
              onClick={handleEstadisticPage}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 shadow transition duration-300 flex gap-2 items-center"
            >
              <ChartArea className="w-5 h-5" />
              Ver Estadísticas
            </button>
          </div>

          {/* Sección: Subir archivo */}
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm mb-8">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Subir Archivo de Egresados
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selección de maestría */}
              <div>
                <label
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="maestria"
                >
                  Maestría
                </label>
                <Select
                  id="maestria"
                  name="maestria"
                  placeholder="Seleccione una maestría"
                  value={programas.find((option) => option.codigo === maestria)}
                  onChange={(selected) => setMaestria(selected?.codigo || "")}
                  options={programas}
                  getOptionLabel={(option) => option.nombre}
                  getOptionValue={(option) => option.codigo}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                />
              </div>

              {/* Carga de archivo */}
              <div>
                <label
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="file"
                >
                  Archivo (.xlsx)
                </label>
                <input
                  type="file"
                  id="file"
                  name="file"
                  accept=".xlsx, .xls"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                />
              </div>

              {/* Botones de subir y refrescar */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="w-full py-2 px-4 text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition duration-300"
                >
                  {loading ? "Subiendo..." : "Subir Archivo"}
                </button>
                <button
                  onClick={() => refetchAlumnosEgresados()}
                  type="button"
                  className="w-full py-2 px-4 text-sm font-medium rounded-lg text-gray-600 bg-gray-200 hover:bg-gray-300 focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 shadow-sm transition duration-300"
                >
                  <RefreshCcw size={16} className="inline-block mr-2" />
                  Refrescar
                </button>
              </div>
            </form>
          </div>

          {/* Sección: Eliminar registros */}
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm mb-8">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Eliminar Registros de Egresados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Selección de maestría */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Maestría
                </label>
                <Select
                  id="maestria-delete"
                  name="maestria-delete"
                  placeholder="Seleccione una maestría"
                  value={programas.find(
                    (option) => option.codigo === deleteMaestria
                  )}
                  onChange={(selected) =>
                    setDeleteMaestria(selected?.codigo || "")
                  }
                  options={programas}
                  getOptionLabel={(option) => option.nombre}
                  getOptionValue={(option) => option.codigo}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              {/* Selección de semestre */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Semestre
                </label>
                <Select
                  id="semestre"
                  name="semestre"
                  placeholder="Seleccione un semestre"
                  value={semestres.find((option) => option.nombre === semestre)}
                  onChange={(selected) =>
                    setSemestre(selected?.nombre.replace(/-/g, "") || "")
                  }
                  options={semestres}
                  getOptionLabel={(option) => option.nombre}
                  getOptionValue={(option) => option.nombre.replace(/-/g, "")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            {/* Botón eliminar */}
            <div className="mt-6">
              <button
                onClick={() => deleteEgresadosData(deleteMaestria, semestre)}
                type="button"
                className="w-full py-2 px-4 text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-offset-2 focus:ring-red-400 shadow-sm transition duration-300"
              >
                <Trash2 size={16} className="inline-block mr-2" />
                Eliminar Registros
              </button>
            </div>
          </div>

          {/* Lista de egresados */}
          <div className="mt-8">
            <EgresadosList shouldRefresh={false} />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default Page;
