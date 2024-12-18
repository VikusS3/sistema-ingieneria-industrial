"use client";

import AuthGuard from "@/app/components/AuthGuard";

import { BackToDashboard } from "@/app/components/BackToDashboard";

import CalendarioEventos from "./CalendarioEventos";

export default function Page() {
  return (
    <AuthGuard>
      <div className="w-full p-12 bg-gray-200/80">
        <div className="mb-5">
          <BackToDashboard />
        </div>
        <CalendarioEventos shouldRefresh />
      </div>
    </AuthGuard>
  );
}
