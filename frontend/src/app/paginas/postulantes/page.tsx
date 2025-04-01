"use client";

import { usePostulantes } from "@/src/app/hooks/Postulantes/usePostulantes";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import AlumnosInscritosList from "./PostulantesList";
import { ChartArea, RefreshCcw } from "lucide-react";
import { useNavigateTo } from "../../utils/navigationUtils";
import { useSemestre } from "../../hooks/Semestre/useSemestre";
import Select from "react-select";

const SubirArchivo: React.FC = () => {
  const {
    handleFileChange,
    handleSubmit,
    setSemestre,
    semestre,
    loading,
    deleteAlumnos,
  } = usePostulantes();
  const { semestres } = useSemestre(false);
  const { navigateTo } = useNavigateTo();
  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/postulantes");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[82rem] mx-auto bg-white shadow-xl rounded-xl p-8">
          <div className="mb-8">
            <BackToDashboard />
          </div>

          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-bold text-gray-800">
              Subir Archivo de Postulantes
            </h1>
            <button
              onClick={handleEstadisticPage}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 shadow transition duration-300 flex gap-2 justify-center items-center"
            >
              <ChartArea className="w-5 h-5" />
              Ver Estadisticas
            </button>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="semestre"
                >
                  Semestre
                </label>
                <Select
                  id="semestre"
                  name="semestre"
                  value={semestres.find(
                    (s) => s.nombre === semestre || s.id_semestre === +semestre
                  )}
                  onChange={(selected) => {
                    setSemestre(selected?.nombre || "");
                  }}
                  options={semestres}
                  getOptionLabel={(option) => option.nombre}
                  getOptionValue={(option) => option.nombre}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="file"
                >
                  Archivo de Postulantes formato .xlsx (Excel)
                </label>
                <input
                  type="file"
                  id="file"
                  name="file"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="submit"
                  className="w-full py-2 px-4 text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition duration-300"
                >
                  {loading ? "Subiendo..." : "Subir Archivo"}
                </button>

                <button
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.location.reload();
                    }
                  }}
                  type="button"
                  className="w-full py-2 px-4 text-sm font-medium rounded-lg text-gray-600 bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 shadow-sm transition duration-300"
                >
                  <RefreshCcw size={16} className="inline-block mr-2" />
                  Refrescar
                </button>

                <button
                  onClick={() => deleteAlumnos(semestre)}
                  type="button"
                  className="w-full py-2 px-4 text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-md transition duration-300"
                >
                  Eliminar Alumnos
                </button>
              </div>
            </form>
          </div>

          <div className="mt-8">
            <AlumnosInscritosList shouldRefresh={false} />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default SubirArchivo;
