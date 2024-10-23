"use client";
import { useState } from "react";
import DelegadoForm from "./DelegadoForm";
import DelegadoList from "./DelegadoList";
import { BackToDashboard } from "@/app/components/BackToDashboard";

export default function Page() {
  const [delegadoId, setDelegadoId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleDelegadoChange = (id?: number) => {
    setDelegadoId(id);
    setShouldFetch((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <h1 className="text-2xl font-bold mb-6">Gestión de Delegados</h1>
        <div className="flex flex-col gap-4">
          <DelegadoForm
            delegadoId={delegadoId}
            onDelegadoChange={handleDelegadoChange}
          />
          <DelegadoList
            shouldRefresh={shouldFetch}
            onDelegadoChange={handleDelegadoChange}
          />
        </div>
      </div>
    </div>
  );
}
