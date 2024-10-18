"use client";
import { useState } from "react";
import AulaForm from "./AulaForm";
import AulaList from "./AulaList";

export default function Page() {
  const [aulaId, setAulaId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleAulaChange = (id?: number) => {
    setAulaId(id);
    setShouldFetch((prev) => !prev);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Gestión de Aulas</h1>
        <div className="flex flex-col gap-4">
          <AulaForm aulaId={aulaId} onAulaChange={handleAulaChange} />
          <AulaList
            shouldRefresh={shouldFetch}
            onAulaChange={handleAulaChange}
          />
        </div>
      </div>
    </div>
  );
}
