import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { BarChart2, LineChart, PieChart } from "lucide-react";
import MatriculadosCantidadChart from "../MatriculadosCantidadChart";
import MatriculadosFecha from "../MatriculadosComparacionSemestre";
import MatriculadosProgramaChart from "../MatriculadosProgramaChart";
import MatriculadosPorAnioIngreso from "../MatriculadosPorSemestre";
import MatriculadosCicloChart from "../MatriculadosInscritosChart";

export default function GraficosSemestreMatriculados(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  return (
    <>
      <div className="mb-6 w-full">
        <MatriculadosCantidadChart codSemestre={codSemestre} />
      </div>
      <div className="mb-6 w-full">
        <BentoBox title="Matriculados Por Día">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Día</span>
          </div>
          <MatriculadosFecha codSemestre={codSemestre} />
        </BentoBox>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Matriculados Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Pograma</span>
          </div>
          <MatriculadosProgramaChart codSemestre={codSemestre} />
        </BentoBox>
        <BentoBox title="Matriculados Año Ingreso" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Año de Ingreso</span>
          </div>
          <MatriculadosPorAnioIngreso codSemestre={codSemestre} />
        </BentoBox>
        <BentoBox title="Matriculados por Ciclo" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Ciclo</span>
          </div>
          <MatriculadosCicloChart codSemestre={codSemestre} />
        </BentoBox>
      </div>
    </>
  );
}
