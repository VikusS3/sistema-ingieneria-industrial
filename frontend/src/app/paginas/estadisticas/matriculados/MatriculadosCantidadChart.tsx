import { useQuery } from "@tanstack/react-query";
import { totalAlumnosMatriculados } from "@/src/app/services/alumnosMat";

export default function MatriculadosCantidadChart(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  const {
    data: totalMatriculados,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["totalMatriculados", codSemestre],
    queryFn: () => totalAlumnosMatriculados(codSemestre),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  if (isLoading) return <div>Cargando...</div>;
  if (isError || !totalMatriculados) return <div>Error al cargar datos</div>;

  return (
    <div className="flex flex-col items-center p-8 border-2 border-gray-400 rounded-lg bg-gray-200 shadow-lg">
      <h2 className="text-gray-900 mb-4 text-3xl uppercase">
        Total Matriculados
      </h2>
      <span className="text-5xl font-extrabold text-blue-600">
        {totalMatriculados.total}
      </span>
    </div>
  );
}
