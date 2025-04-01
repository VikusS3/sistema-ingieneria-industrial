"use client";

import AuthGuard from "@/src/app/components/ui/AuthGuard";
import Calendario from "../Calendario";
import { BackToDashboardSustentaciones } from "@/src/app/components/backButtons/BackToDashboardSustentacion";

export default function Page() {
  return (
    <AuthGuard>
      <div className="w-full p-12 bg-gray-200/80">
        <div className="mb-5">
          <BackToDashboardSustentaciones />
        </div>
        <Calendario shouldRefresh />
      </div>
    </AuthGuard>
  );
}
