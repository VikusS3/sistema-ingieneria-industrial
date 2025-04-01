"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import SilabusListUser from "./SilabusListUser";

export default function Page() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8">
        <div className="max-w-[83rem] mx-auto">
          {/* Botón para volver al dashboard */}
          <div className="mb-6">
            <BackToDashboardUsuario />
          </div>

          {/* Lista de aulas */}
          <div className="flex flex-col gap-4">
            <SilabusListUser
              shouldRefresh={false} // Prop para refrescar la lista
              onSilabusChange={() => {}} // Prop para actualizar la lista
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
