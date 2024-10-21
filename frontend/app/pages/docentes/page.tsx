"use client";
import { useState } from "react";
import DocenteList from "./DocenteList";
import { DocenteForm } from "./DocenteForm";
export default function Page() {
  const [docenteId, setDocenteId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleDocenteChange = (id?: number) => {
    setDocenteId(id);
    setShouldFetch((prev) => !prev);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Gestión de Docentes</h1>
        <div className="flex flex-col gap-4">
          <DocenteForm
            docenteId={docenteId}
            onDocenteChange={handleDocenteChange}
          />
          <DocenteList
            shouldRefresh={shouldFetch}
            onDocenteChange={handleDocenteChange}
          />
        </div>
      </div>
    </div>
  );
}
