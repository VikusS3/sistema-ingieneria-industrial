"use client";

import { BentoBox } from "@/src/app/components/ui/BentoBox";
import {
  LayoutGrid,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  RadarIcon,
  LineChart,
  AreaChart,
  BarChart2,
} from "lucide-react";
import { BackToDashboardUsuario } from "@/src/app/components/backButtons/BackToDashboardUsuario";
import SustentacionesAnioChart from "../sustentaciones/SustentacionesAnioChart";
import DelegadoSemestreChart from "../delegados/DelegadosSemestreChart";
import CursosPorDelegadosChart from "../cursos/CursosPorDelegadosChart";
import { CursosPorProgramaChart } from "../cursos/CursosPorProgramaChart";
import { DocentePorGradoChart } from "../docentes/DocentePorGradoChart";
import SustentacionesParticipacionesChart from "../sustentaciones/SustentacionesParticipacionesChart";
import SilabusSemestreChart from "../silabus/SilabusSemestreChart";
import CargaHorarioDocenteChart from "../horario/CargaHorarioDocenteChart";
import GradoSustentacionesChart from "../sustentaciones/GradoSustentacionesChart";
import { MencionSustentacionesChart } from "../sustentaciones/MencionSustentacionesChar";
import { EventoPorAnioChart } from "../eventos/EventoPorAnioChart";
import { EventoPorMesChart } from "../eventos/EventoPorMesChart";
import { EventoPorTipoChart } from "../eventos/EventoPorTipoChart";
import SilabusProgramaChart from "../silabus/SilabusProgramaChart";
import MesaDeAyudaEstadoChart from "../mesaDeAyuda/MesaDeAyudaEstadoChart";
import MesaDeAyudaPrioridadChart from "../mesaDeAyuda/MesaDeAyudaPrioridadChart";
import MesaDeAyudaTecnicoChart from "../mesaDeAyuda/MesaDeAyudaTecnicoStats";
import { DocentePorContratoChart } from "../docentes/DocentePorContratoChart";
import { CantidadJustificacionesChart } from "../asistenciaDocente/CantidadJustificacionesChart";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackToDashboardUsuario />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox
          title="Sustentacion por Grado Finalizadas"
          className="h-[300px] "
        >
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-pink-500" />
            <span className="text-sm text-gray-600">Demografia</span>
          </div>
          <GradoSustentacionesChart />
        </BentoBox>
        <BentoBox
          title="Sustentacione por Año Finalizadas"
          className="h-[300px] "
        >
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600">Tendencia Año</span>
          </div>
          <SustentacionesAnioChart />
        </BentoBox>

        <BentoBox title="Delegados Semestres" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Por Semestre</span>
          </div>
          <DelegadoSemestreChart />
        </BentoBox>

        <BentoBox title="Delegados Por Curso" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-indigo-500" />
            <span className="text-sm text-gray-600">
              Cantidad de cursos por delegado
            </span>
          </div>
          <CursosPorDelegadosChart />
        </BentoBox>

        <BentoBox title="Cursos Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Por Pograma</span>
          </div>
          <CursosPorProgramaChart />
        </BentoBox>

        <BentoBox title="Docente Por Grado" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <RadarIcon className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">
              Distribucion de docentes por grado
            </span>
          </div>
          <DocentePorGradoChart />
        </BentoBox>

        <BentoBox title="Participacion Docente" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <LineChart className="w-4 h-4 text-emerald-500" />
            <span className="text-sm text-gray-600">
              Participacion en sustentaciones por docente
            </span>
          </div>
          <SustentacionesParticipacionesChart />
        </BentoBox>

        <BentoBox title="Silabus Por Semestre" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <AreaChart className="w-4 h-4 text-cyan-500" />
            <span className="text-sm text-gray-600">
              Cantidad de silabus por semestre
            </span>
          </div>
          <SilabusSemestreChart />
        </BentoBox>

        <BentoBox title="Carga Horaria" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-indigo-500" />
            <span className="text-sm text-gray-600">
              Horas de trabajo por docente
            </span>
          </div>
          <CargaHorarioDocenteChart />
        </BentoBox>
        <BentoBox
          title="Sustentaciones por Mención Finalizadas"
          className="h-[300px] "
        >
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Menciones</span>
          </div>
          <MencionSustentacionesChart />
        </BentoBox>
        <BentoBox title="Eventos por Tipo de Evento" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Menciones</span>
          </div>
          <EventoPorTipoChart />
        </BentoBox>
        <BentoBox title="Eventos por Mes" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Menciones</span>
          </div>
          <EventoPorMesChart />
        </BentoBox>
        <BentoBox title="Eventos por Año" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Eventos</span>
          </div>
          <EventoPorAnioChart />
        </BentoBox>
        <BentoBox title="Silabus Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-cyan-500" />
            <span className="text-sm text-gray-600">
              Cantidad de silabus por programa
            </span>
          </div>
          <SilabusProgramaChart />
        </BentoBox>
        <BentoBox title="Cantidad de Solicitudes" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">
              Cantidad de solicitudes por estado
            </span>
          </div>
          <MesaDeAyudaEstadoChart />
        </BentoBox>
        <BentoBox title="Solicitudes por Prioridad" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">
              Cantidad de solicitudes por prioridad
            </span>
          </div>
          <MesaDeAyudaPrioridadChart />
        </BentoBox>
        <BentoBox title="Solicitudes antentidas Por" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">
              Cantidad de solicitudes atendidas por técnico
            </span>
          </div>
          <MesaDeAyudaTecnicoChart />
        </BentoBox>
        <BentoBox title="Docente Por Contrato" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">
              Distribucion de docentes por contrato
            </span>
          </div>
          <DocentePorContratoChart />
        </BentoBox>
        <BentoBox title="Cantidad de Justificaciones" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">
              Distribucion de justicaciones por registro
            </span>
          </div>
          <CantidadJustificacionesChart />
        </BentoBox>
      </div>
    </div>
  );
}
