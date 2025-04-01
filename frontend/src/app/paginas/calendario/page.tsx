"use client";

import AuthGuard from "@/src/app/components/ui/AuthGuard";

import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";

import Calendario from "./Calendario";

export default function Page() {
  return (
    <AuthGuard>
      <div className="w-full p-12 bg-gray-200/80">
        <div className="mb-5">
          <BackToDashboard />
        </div>
        <Calendario shouldRefresh />
      </div>
    </AuthGuard>
  );
}
