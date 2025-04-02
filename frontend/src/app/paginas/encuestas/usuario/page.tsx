"use client";
import { useState } from "react";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import useModal from "@/src/app/hooks/Modal/useModal";
import FormularioListUser from "./FormularioList";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const { handleChange } = useModal(setShouldFetch);
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboardUsuario />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Encuestas
            </h1>
          </div>

          <div className="flex flex-col gap-6">
            <FormularioListUser
              shouldRefresh={shouldFetch}
              onFormularioChange={handleChange}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
