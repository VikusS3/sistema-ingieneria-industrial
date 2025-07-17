"use client";

import { LayoutGrid, PieChart } from "lucide-react";
import { BackButton } from "@/src/app/components/Buttons/BackButton";

import FacultadesChart from "./FacultadesChart";
import { BentoBox } from "@/src/app/components/ui/BentoBox";
import FacultadTasaDeCumplimiento from "./FacultadTasaDeCumplimiento";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center w-full bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-4">
            <LayoutGrid className="w-10 h-10 text-indigo-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard de Estadísticas de Facultades
              </h1>
              <p className="text-gray-600 mt-1">
                Tus métricas y estadísticas más importantes en un solo lugar
              </p>
            </div>
          </div>
          <BackButton title="Volver a Facultades" href="/paginas/facultades" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 max-w-7xl mx-auto">
          <BentoBox title="Distribucion de Facultades" className="fit-content">
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">
                Distribucion de facultades
              </span>
            </div>
            <FacultadesChart />
          </BentoBox>

          <BentoBox
            title="Tasa de cumplimiento de facultades"
            className="fit-content"
          >
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">
                Tasa de cumplimiento de facultades
              </span>
            </div>
            <FacultadTasaDeCumplimiento />
          </BentoBox>
        </div>
      </div>
    </div>
  );
}
