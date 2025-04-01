"use client";

import AuthGuard from "@/src/app/components/ui/AuthGuard";
import CalendarioEventos from "../CalendarioEventos";
import { BackToDashboardEventos } from "@/src/app/components/backButtons/BackToDashboardEventos";

export default function Page() {
  return (
    <AuthGuard>
      <div className="w-full p-12 bg-gray-200/80">
        <div className="mb-5">
          <BackToDashboardEventos />
        </div>
        <CalendarioEventos shouldRefresh />
      </div>
    </AuthGuard>
  );
}
