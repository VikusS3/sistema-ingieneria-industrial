"use client";
import { useState } from "react";
import HorarioList from "./HorarioList";
import HorarioForm from "./HorarioForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const [horarioId, setHorarioId] = useState<number | undefined>(undefined);
  const handleHorarioChange = (id?: number) => {
    setHorarioId(id);
    setShouldFetch((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <h1 className="text-2xl font-bold mb-6">Gestión de Horarios</h1>
        <div className="flex flex-col gap-4">
          <HorarioForm
            horarioId={horarioId}
            onHorarioChange={handleHorarioChange}
          />
          <HorarioList
            shouldRefresh={shouldFetch}
            onHorarioChange={handleHorarioChange}
          />
        </div>
      </div>
    </div>
  );
}
