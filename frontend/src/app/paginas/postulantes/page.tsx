"use client";

import { usePostulantes } from "@/src/app/hooks/Postulantes/usePostulantes";
import { BackToDashboard } from "@/src/app/components/BackToDashboard";
import AuthGuard from "@/src/app/components/AuthGuard";
import AlumnosInscritosList from "./PostulantesList";
import { RefreshCcw } from "lucide-react";
const SubirArchivo: React.FC = () => {
  const { handleFileChange, handleSubmit, setSemestre, semestre, loading } =
    usePostulantes();

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[82rem] mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-6">
              Subir Archivo de Postulantes
            </h1>
          </div>
          <div className="bg-white p-8 rounded-lg">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Semestre
                </label>
                <input
                  type="text"
                  name="semestre"
                  value={semestre}
                  onChange={(e) => setSemestre(e.target.value)}
                  placeholder="Ejemplo: 2024-1"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Archivo de Postulantes
                </label>
                <input
                  type="file"
                  name="file"
                  onChange={handleFileChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {loading ? "Subiendo..." : "Subir Archivo"}
              </button>
              <button
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.reload();
                  }
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50 mt-2"
              >
                <RefreshCcw size={16} className="mr-2" />
              </button>
            </form>
          </div>

          <AlumnosInscritosList shouldRefresh={false} />
        </div>
      </div>
    </AuthGuard>
  );
};

export default SubirArchivo;
