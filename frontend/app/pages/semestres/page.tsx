"use client";
import { useState } from "react";
import SemestreForm from "./SemestreForm";
import SemestreList from "./SemestreList";

export default function Page() {
  const [semestreId, setSemestreId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);

  const handleSemestreChange = (id?: number) => {
    setSemestreId(id);
    setShouldFetch((prev) => !prev);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Gestión de Semestres</h1>
        <div className="flex flex-col gap-4">
          <SemestreForm
            semestreId={semestreId}
            onSemestreChange={handleSemestreChange}
          />
          <SemestreList
            shouldRefresh={shouldFetch}
            onSemestreChange={handleSemestreChange}
          />
        </div>
      </div>
    </div>
  );
}
