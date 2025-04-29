"use client";
import { BarChart2, LineChart, PieChart } from "lucide-react";
import { BentoBox } from "../ui/BentoBox";
import MatriculadosCantidadChart from "../../paginas/estadisticas/matriculados/MatriculadosCantidadChart";
import MatriculadosProgramaChart from "../../paginas/estadisticas/matriculados/MatriculadosProgramaChart";
import MatriculadosCicloChart from "../../paginas/estadisticas/matriculados/MatriculadosInscritosChart";
import MatriculadosPorAnioIngreso from "../../paginas/estadisticas/matriculados/MatriculadosPorSemestre";
import MatriculadosFecha from "../../paginas/estadisticas/matriculados/MatriculadosComparacionSemestre";

export default function GraficosGeneralesMatriculados() {
  return (
    <>
      <div className="mb-6 w-full">
        <MatriculadosCantidadChart />
      </div>
      <div className="mb-6 w-full">
        <BentoBox title="Matriculados Por Día">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Día</span>
          </div>
          <MatriculadosFecha />
        </BentoBox>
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
      </div>
    </>
  );
}
