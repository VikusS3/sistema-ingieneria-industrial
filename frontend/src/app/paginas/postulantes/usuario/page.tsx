"use client";

import AuthGuard from "@/src/app/components/ui/AuthGuard";

import { RefreshCcw } from "lucide-react";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import AlumnosInscritosList from "../PostulantesList";

const SubirArchivo: React.FC = () => {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[82rem] mx-auto">
          <div className="mb-6">
            <BackToDashboardUsuario />
          </div>

          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50 mt-2"
          >
            <RefreshCcw size={16} className="mr-2" />
          </button>

          <AlumnosInscritosList shouldRefresh={false} />
        </div>
      </div>
    </AuthGuard>
  );
};

export default SubirArchivo;
