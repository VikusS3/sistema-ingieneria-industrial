"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import Perfil from "@/src/app/components/docentes/Perfil";

import useAuth from "@/src/app/hooks/Auth/useAuth";
import { useDocenteCursos } from "@/src/app/hooks/Docentes/useDocenteCursos";
import { LogOut, User } from "lucide-react";

export default function Page() {
  const { usuarioData, logout } = useAuth();

  //Obtener el idDocente del localStorage
  // Obtener el id del docente del localStorage
  let idDocente = "";
  try {
    const usuario = localStorage.getItem("usuario");
    if (usuario) {
      const parsed = JSON.parse(usuario);
      idDocente = parsed.id?.toString() ?? "";
    }
  } catch (error) {
    console.error("Error parsing usuario from localStorage:", error);
  }

  const { cursos, docente, loading, error } = useDocenteCursos(
    Number(idDocente)
  );
  const handleLogout = () => {
    logout();
  };
  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error al cargar los cursos</div>;
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Unidad de Postgrado - Facultad de Ingeniería Industrial
            </h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">
                  {usuarioData?.nombre} {usuarioData?.apellido}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center bg-red-500 text-white rounded-full px-4 py-2 hover:bg-red-600 transition-colors duration-300"
              >
                <LogOut className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Cerrar Sesion</span>
              </button>
            </div>
          </div>
          <Perfil docente={docente ?? ""} cursos={cursos} loading={loading} />
        </div>
      </div>
    </AuthGuard>
  );
}
