"use client";
import { BarChart2, LineChart, BarChart, PieChart } from "lucide-react";
import { BentoBox } from "../ui/BentoBox";
import PostulantesPorgramaChart from "../../paginas/estadisticas/postulantes/PostulantesPorgramaChart";
import { PostulantesSemestreChart } from "../../paginas/estadisticas/postulantes/PostulantesSemestreChart";
import PostulantesSexoChart from "../../paginas/estadisticas/postulantes/PostulantesSexoChart";
import PostulantesEstadoChart from "../../paginas/estadisticas/postulantes/PostulantesEstadoChart";
import PostulantesDiscapacidadChart from "../../paginas/estadisticas/postulantes/PostulantesDiscapacidadChart";
import PostulantesPaisChart from "../../paginas/estadisticas/postulantes/PostulantesPaisChart";
import PostulantesDistribucionEdadChart from "../../paginas/estadisticas/postulantes/PostulantesDistribucionEdadChart";

export default function GraficosGenerales() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      <BentoBox title="Postulantes Por Programa" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <BarChart2 className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Pograma</span>
        </div>
        <PostulantesPorgramaChart />
      </BentoBox>
      <BentoBox title="Postulantes Por Semestre" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <LineChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Semestre</span>
        </div>
        <PostulantesSemestreChart />
      </BentoBox>
      <BentoBox title="Postulantes Por Sexo" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <PieChart className="w-4 h-4 text-purple-500" />
          <span
            className="text-sm text
            -gray-600"
          >
            Por Sexo
          </span>
        </div>
        <PostulantesSexoChart />
      </BentoBox>
      <BentoBox title="Postulantes Por Estado Civil" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <BarChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Estado Civil</span>
        </div>
        <PostulantesEstadoChart />
      </BentoBox>
      <BentoBox title="Postulantes Por Discapacidad" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <PieChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Discapacidad</span>
        </div>
        <PostulantesDiscapacidadChart />
      </BentoBox>
      <BentoBox title="Postulantes Por País" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <BarChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por País</span>
        </div>
        <PostulantesPaisChart />
      </BentoBox>
      <BentoBox title="Distribución de Edad" className="h-[300px] ">
        <div className="flex items-center gap-2 mb-2">
          <BarChart className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-gray-600">Por Edad</span>
        </div>
        <PostulantesDistribucionEdadChart />
      </BentoBox>
    </div>
  );
}
