import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { BarChart2, BarChart3, LineChart } from "lucide-react";
import MatriculadosCantidadSemestreChart from "./MatriculadosCantidadChart";
import MatriculadosRecientes from "./GraficoSemestreMatriculadosRecientes";
import MatriculadosPorProgramaChart from "./MatriculadoPorProgramaChart";
import MatriculadosComparacionPorSemestre from "./MatriculaInscritosComparacionSemestre";
import ComparacionInscritosMatriculadosPorPrograma from "./MatriculaInscritosMatriculadosPorPrograma";

export default function GraficosSemestreMatriculados({
  semestre,
}: {
  semestre: string;
}) {
  return (
    <>
      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Cantidad">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Cantidad</span>
          </div>
          <MatriculadosCantidadSemestreChart semestre={semestre} />
        </BentoBox>
      </div>
      <div className="mb-6 w-full">
        <BentoBox title="Postulantes Por Día">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Día</span>
          </div>
          <MatriculadosRecientes semestre={semestre} />
        </BentoBox>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Postulantes Por Programa" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Programa</span>
          </div>
          <MatriculadosPorProgramaChart semestre={semestre} />
        </BentoBox>
        <BentoBox title="Postulantes Por Programa" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Programa</span>
          </div>
          <MatriculadosComparacionPorSemestre semestre={semestre} />
        </BentoBox>
        <BentoBox title="Postulantes Por Programa" className="h-[300px]">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Programa</span>
          </div>
          <ComparacionInscritosMatriculadosPorPrograma semestre={semestre} />
        </BentoBox>
      </div>
    </>
  );
}
