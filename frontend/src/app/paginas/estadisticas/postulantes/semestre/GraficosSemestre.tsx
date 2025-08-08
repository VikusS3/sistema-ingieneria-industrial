import { BentoBox } from "@/src/app/components/ui/BentoBox";
import {
  BarChart,
  BarChart2,
  BarChart3,
  LineChart,
  PieChart,
} from "lucide-react";
import PostulantesDiscapacidadChartSemestre from "./PostulantesDiscapacidadSemestre";
import PostulantesDistribucionEdadChartSemestre from "./PostulantesDistribucionSemestre";
import PostulantesPorgramaChartSemestre from "./PostulanteProgramaSemestre";
import PostulantesSexoChartSemestre from "./PostulantesSexoSemestre";
import PostulantesPaisChartSemestre from "./PostulantesPaisSemestre";
import PostulantesEstadoChartSemestre from "./PostulantesEstadoSemestre";
import PostulantesVacantesCumplimientoChartSemestre from "./PostulantesVacantesCumplimineto";
import PostulantesPorDia from "./PostulantesPorDia";
import PostulantesUniversidadChartSemestre from "./PostulantesUniversidadChart";
import PostulantesCantidadChart from "./PostulantesCantidadChart";
import PostulanteCargoLaboralSemestre from "./PostulanteCargoLaboralSemestre";

export default function GraficosSemestre({ semestre }: { semestre: string }) {
  return (
    <>
      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Cantidad">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Cantidad</span>
          </div>
          <PostulantesCantidadChart semestre={semestre} />
        </BentoBox>
      </div>
      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Por Día">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Día</span>
          </div>
          <PostulantesPorDia semestre={semestre} />
        </BentoBox>
      </div>

      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Vacantes Cumplimiento">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Vacantes</span>
          </div>
          <PostulantesVacantesCumplimientoChartSemestre semestre={semestre} />
        </BentoBox>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Postulantes Por Programa" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Programa</span>
          </div>
          <PostulantesPorgramaChartSemestre semestre={semestre} />
        </BentoBox>

        <BentoBox title="Postulantes Por Sexo" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Sexo</span>
          </div>
          <PostulantesSexoChartSemestre semestre={semestre} />
        </BentoBox>

        <BentoBox title="Postulantes Por Estado Civil" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Estado Civil</span>
          </div>
          <PostulantesEstadoChartSemestre semestre={semestre} />
        </BentoBox>

        <BentoBox title="Postulantes Por Discapacidad" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Discapacidad</span>
          </div>
          <PostulantesDiscapacidadChartSemestre semestre={semestre} />
        </BentoBox>

        <BentoBox title="Postulantes Por País" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por País</span>
          </div>
          <PostulantesPaisChartSemestre semestre={semestre} />
        </BentoBox>

        <BentoBox title="Distribución de Edad" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Edad</span>
          </div>
          <PostulantesDistribucionEdadChartSemestre semestre={semestre} />
        </BentoBox>
      </div>

      <div className="mb-6 w-full mt-6">
        <BentoBox title="Postulantes Por Cargos Laborales">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Cargos Laborales</span>
          </div>
          <PostulanteCargoLaboralSemestre semestre={semestre} />
        </BentoBox>
      </div>

      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Por Universidad">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Universidad</span>
          </div>
          <PostulantesUniversidadChartSemestre semestre={semestre} />
        </BentoBox>
      </div>
    </>
  );
}
