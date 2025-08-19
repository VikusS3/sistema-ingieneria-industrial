import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { BarChart2, LineChart, PieChart } from "lucide-react";
import MatriculadosCantidadChart from "../MatriculadosCantidadChart";
import MatriculadosProgramaChart from "../MatriculadosProgramaChart";
import MatriculadosPorAnioIngreso from "../MatriculadosPorSemestre";
import MatriculadosCicloChart from "../MatriculadosInscritosChart";
import MatriculadosEspecialidad from "../MatriculadosEspecialidad";

export default function GraficosSemestreMatriculados(
  { codSemestre }: { codSemestre?: string } = { codSemestre: undefined }
) {
  return (
    <>
      <div className="mb-6 w-full">
        <MatriculadosCantidadChart codSemestre={codSemestre} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Matriculados Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Programa</span>
          </div>
          <MatriculadosProgramaChart codSemestre={codSemestre} />
        </BentoBox>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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

        <BentoBox title="Matriculados por Especialidad" className="h-[500px] ">
          <MatriculadosEspecialidad codSemestre={codSemestre} />
        </BentoBox>
      </div>
    </>
  );
}
