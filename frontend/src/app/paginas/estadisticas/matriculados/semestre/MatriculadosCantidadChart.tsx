import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculadosPorSemestre } from "@/src/app/services/matriculadosServices";

export default function MatriculadosCantidadSemestreChart({
  semestre,
}: {
  semestre: string | null;
}) {
  const { data: totalMatriculados } = useQuery({
    queryKey: ["totalMatriculados", semestre],
    queryFn: () => totalAlumnosMatriculadosPorSemestre(semestre!),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });
  if (!semestre) {
    return <div className="text-red-500">Semestre no definido</div>;
  }

  return (
    <div className="flex flex-col items-center p-8 border-2 border-gray-400 rounded-lg bg-gray-200 shadow-lg">
      <h2 className="text-gray-900 mb-4 text-3xl uppercase">Total Inscritos</h2>
      <span className="text-5xl font-extrabold text-blue-600">
        {totalMatriculados?.total_matriculados}
      </span>
    </div>
  );
}
