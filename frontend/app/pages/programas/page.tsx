"use client";
import { useState } from "react";
import ProgramaList from "./ProgramaList";
import ProgramaForm from "./ProgramaForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";

export default function Page() {
  const [programaId, setProgramaId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleProgramaChange = (id?: number) => {
    setProgramaId(id);
    setShouldFetch((prev) => !prev);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <h1 className="text-2xl font-bold mb-6">Gestión de Programas</h1>
        <div className="flex flex-col gap-4">
          <ProgramaForm
            programaId={programaId}
            onProgramaChange={handleProgramaChange}
          />
          <ProgramaList
            shouldRefresh={shouldFetch}
            onProgramaChange={handleProgramaChange}
          />
        </div>
      </div>
    </div>
  );
}
