import { useState, useEffect } from "react";
import { fetchCantidadInscritosSemestre } from "@/src/app/services/alumnosServices";

export default function PostulantesCantidadChart({
  semestre,
}: {
  semestre: string;
}) {
  const [totalInscritos, setTotalInscritos] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchCantidadInscritosSemestre(semestre);
      setTotalInscritos(result.total_inscritos);
    };

    fetchData();
  }, [semestre]);

  return (
    <div className="flex flex-col items-center p-8 border-2 border-gray-400 rounded-lg bg-gray-200 shadow-lg">
      <h2 className="text-gray-900 mb-4 text-3xl uppercase">Total Inscritos</h2>
      <span className="text-5xl font-extrabold text-blue-600">
        {totalInscritos}
      </span>
    </div>
  );
}
