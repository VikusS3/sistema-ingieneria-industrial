"use client";
import AuthGuard from "@/src/app/components/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";

import AulaListUser from "./AulaListUser";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Botón para volver al dashboard */}
          <div className="mb-6">
            <BackToDashboardUsuario />
          </div>

          {/* Título y botón para abrir el modal */}

          {/* Lista de aulas */}
          <div className="flex flex-col gap-4">
            <AulaListUser
              shouldRefresh={false} // Prop para refrescar la lista
              onAulaChange={() => {}} // Usar para editar
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
