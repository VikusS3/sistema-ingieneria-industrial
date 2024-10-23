"use client";
import { useState } from "react";
import CursosList from "./CursosList";
import CursosForm from "./CursosForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";
export default function Page() {
  const [cursoId, setCursoId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleCursoChange = (id?: number) => {
    setCursoId(id);
    setShouldFetch((prev) => !prev);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <h1 className="text-2xl font-bold mb-6">Gestión de Cursos</h1>
        <div className="flex flex-col gap-4">
          <CursosForm cursoId={cursoId} onCursoChange={handleCursoChange} />
          <CursosList
            shouldRefresh={shouldFetch}
            onCursoChange={handleCursoChange}
          />
        </div>
      </div>
    </div>
  );
}
