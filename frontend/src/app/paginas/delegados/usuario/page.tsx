"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import DelegadoListUser from "./DelegadoListUser";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8">
        <div className="max-w-5xl mx-auto">
          {/* Botón para volver al dashboard */}
          <div className="mb-6">
            <BackToDashboardUsuario />
          </div>

          {/* Título y botón para abrir el modal */}

          {/* Lista de aulas */}
          <div className="flex flex-col gap-4">
            <DelegadoListUser
              shouldRefresh={false} // Prop para refrescar la lista
              onDelegadoChange={() => {}} // Prop para actualizar la lista
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
