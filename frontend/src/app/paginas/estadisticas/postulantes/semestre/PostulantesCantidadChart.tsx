import { useQuery } from "@tanstack/react-query";
import { fetchCantidadInscritosSemestre } from "@/src/app/services/alumnosServices";
import { BarChartSkeleton } from "@/src/app/components/skeletons/estadisticas/SkeletonsCharts";

export default function PostulantesCantidadChart({
  semestre,
}: {
  semestre: string;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["postulantesCantidad", semestre],
    queryFn: () => fetchCantidadInscritosSemestre(semestre),
    enabled: !!semestre, // solo hace fetch si semestre no está vacío
  });

  const totalInscritos = data ? data.total_inscritos : 0;

  if (isLoading) return <BarChartSkeleton />;
  if (error) return <p className="text-red-500">Error al cargar datos</p>;

  return (
    <div className="flex flex-col items-center p-8 border-2 border-gray-400 rounded-lg bg-gray-200 shadow-lg">
      <h2 className="text-gray-900 mb-4 text-3xl uppercase">Total Inscritos</h2>
      <span className="text-5xl font-extrabold text-blue-600">
        {totalInscritos}
      </span>
    </div>
  );
}
