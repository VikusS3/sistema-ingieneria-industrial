"use client";
import { BarChart2, LineChart, PieChart } from "lucide-react";
import { BentoBox } from "../ui/BentoBox";
import MatriculadosCantidadChart from "../../paginas/estadisticas/matriculados/MatriculadosCantidadChart";
import MatriculadosProgramaChart from "../../paginas/estadisticas/matriculados/MatriculadosProgramaChart";
import MatriculadosCicloChart from "../../paginas/estadisticas/matriculados/MatriculadosInscritosChart";
import MatriculadosPorAnioIngreso from "../../paginas/estadisticas/matriculados/MatriculadosPorSemestre";
import { MatriculadosPorMaestriaCiclo } from "../../paginas/estadisticas/matriculados/MatriculadosPorMaestriaCiclo";
import MatriculadosDistribucionCreditos from "../../paginas/estadisticas/matriculados/MatriculadosDistribucionCreditos";
import MatriculadosCantidadCodPlan from "../../paginas/estadisticas/matriculados/MatriculadosCantidadCodPlan";

export default function GraficosGeneralesMatriculados() {
  return (
    <>
      <div className="mb-6 w-full">
        <MatriculadosCantidadChart />
      </div>
      <div className="mb-6 w-full">
        <div className="flex items-center gap-2 mb-2">
          <PieChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Maestría y Ciclo</span>
        </div>
        <MatriculadosPorMaestriaCiclo />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Matriculados Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Pograma</span>
          </div>
          <MatriculadosProgramaChart />
        </BentoBox>
        <BentoBox title="Matriculados Año Ingreso" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Año de Ingreso</span>
          </div>
          <MatriculadosPorAnioIngreso />
        </BentoBox>
        <BentoBox title="Matriculados por Ciclo" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Ciclo</span>
          </div>
          <MatriculadosCicloChart />
        </BentoBox>
        <BentoBox
          title="Distribución de Creditaje Promedio"
          className="h-[300px] "
        >
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">
              Distribución de Creditaje Promedio
            </span>
          </div>
          <MatriculadosDistribucionCreditos />
        </BentoBox>
        <BentoBox title="Matriculados por Plan" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Plan</span>
          </div>
          <MatriculadosCantidadCodPlan />
        </BentoBox>
      </div>
    </>
  );
}
