"use client";

import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import CalendarioEventos from "../CalendarioEventos";

export default function Page() {
  return (
    <AuthGuard>
      <div className="w-full p-12 bg-gray-200">
        <div className="mb-5">
          <BackToDashboardUsuario />
        </div>
        <CalendarioEventos shouldRefresh />
      </div>
    </AuthGuard>
  );
}
