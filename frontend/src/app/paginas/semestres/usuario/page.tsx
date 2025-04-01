"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import SemestreListUser from "./SemestreListUser";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Botón para volver al dashboard */}
          <div className="mb-6">
            <BackToDashboardUsuario />
          </div>

          {/* Lista de aulas */}
          <div className="flex flex-col gap-4">
            <SemestreListUser
              shouldRefresh={false} // Prop para refrescar la lista
              onSemestreChange={() => {}} // Prop para actualizar la lista
              isModalOpen={false} // Prop para indicar si el modal está abierto
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
