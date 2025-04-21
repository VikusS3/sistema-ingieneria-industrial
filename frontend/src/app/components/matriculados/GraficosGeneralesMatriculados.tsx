"use client";
import { BarChart2, LineChart } from "lucide-react";
import { BentoBox } from "../ui/BentoBox";
import MatriculadosCantidadChart from "../../paginas/estadisticas/matriculados/MatriculadosCantidadChart";
import MatriculadosProgramaChart from "../../paginas/estadisticas/matriculados/MatriculadosProgramaChart";
import MatriculadosPorSemestre from "../../paginas/estadisticas/matriculados/MatriculadosPorSemestre";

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
        {/* <BentoBox title="Postulantes Por Sexo" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span
              className="text-sm text
            -gray-600"
            >
              Por Sexo
            </span>
          </div>
        </BentoBox>
        <BentoBox title="Postulantes Por Estado Civil" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Estado Civil</span>
          </div>
        </BentoBox>
        <BentoBox title="Postulantes Por Discapacidad" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Discapacidad</span>
          </div>
        </BentoBox>
        <BentoBox title="Postulantes Por País" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por País</span>
          </div>
        </BentoBox>
        <BentoBox title="Distribución de Edad" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Edad</span>
          </div>
        </BentoBox> */}
      </div>
    </>
  );
}
