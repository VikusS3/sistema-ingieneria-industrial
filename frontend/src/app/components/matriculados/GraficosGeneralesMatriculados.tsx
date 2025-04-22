"use client";
import { BarChart2, LineChart } from "lucide-react";
import { BentoBox } from "../ui/BentoBox";
import MatriculadosCantidadChart from "../../paginas/estadisticas/matriculados/MatriculadosCantidadChart";
import MatriculadosProgramaChart from "../../paginas/estadisticas/matriculados/MatriculadosProgramaChart";
import MatriculadosPorSemestre from "../../paginas/estadisticas/matriculados/MatriculadosPorSemestre";
import MatriculadosInscritosChart from "../../paginas/estadisticas/matriculados/MatriculadosInscritosChart";
import MatriculadosComparacionSemestre from "../../paginas/estadisticas/matriculados/MatriculadosComparacionSemestre";

export default function GraficosGeneralesMatriculados() {
  return (
    <>
      <div className="mb-6 w-full">
        <MatriculadosCantidadChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Postulantes Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Pograma</span>
          </div>
          <MatriculadosProgramaChart />
        </BentoBox>
        <BentoBox title="Postulantes Por Semestre" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Semestre</span>
          </div>
          <MatriculadosPorSemestre />
        </BentoBox>
        <BentoBox title="Postulantes Por Inscritos" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Inscritos</span>
          </div>
          <MatriculadosInscritosChart />
        </BentoBox>
        <BentoBox title="Postulantes Por Semestre" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Semestre</span>
          </div>
          <MatriculadosComparacionSemestre />
        </BentoBox>
      </div>
    </>
  );
}
