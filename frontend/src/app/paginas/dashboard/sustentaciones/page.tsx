"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";

import CrudButtonUsuario from "@/src/app/components/Buttons/CrudButtonsUsuario";
import { sustentacionesOptions } from "@/src/app/constants/crudOptions";
import useAuth from "@/src/app/hooks/Auth/useAuth";
import { LogOut, User } from "lucide-react";

export default function Page() {
  const { usuarioData, logout } = useAuth();
  const handleLogout = () => {
    logout();
  };
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Facultad Inginere Industrial - Unidad de PostGrado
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {sustentacionesOptions.map((operation, index) => (
              <CrudButtonUsuario
                key={index}
                icon={operation.icon}
                label={operation.label}
                href={operation.href}
              />
            ))}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
