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
    <div className="flex flex-col items-center p-5 border border-gray-300 rounded-lg bg-gray-100">
      <h2 className="text-gray-800 mb-2">Total Inscritos</h2>
      <span className="text-2xl font-bold text-blue-500">{totalInscritos}</span>
    </div>
  );
}
