/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AlumnoExtendido } from "@/src/app/types/Notas";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { NotasTable } from "@/src/app/components/notas/NotasTable";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";
import DownloadExcel from "@/src/app/components/notas/DownloadExcel";
import { useNotasForm } from "@/src/app/hooks/Notas/useNotasForm";
import SinAlumnos from "@/src/app/components/notas/SinAlumnos";

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  const {
    data,
    error,
    isLoading,
    handleInputChange,
    handleGuardar,
    ediciones,
    handleGuardarTodo,
    setEdiciones,
  } = useNotasForm(idHorario);

  useEffect(() => {
    if (data?.alumnos) {
      setEdiciones((prev) => {
        const nuevasEdiciones: Record<number, AlumnoExtendido> = {};
        data.alumnos.forEach((alumno) => {
          nuevasEdiciones[alumno.cod_alumno] = {
            ...(prev[alumno.cod_alumno] ?? {}), // First spread existing data
            ...alumno, // Then spread alumno data (overwrites previous if exists)
            id_horario: Number(idHorario), // Finally, ensure id_horario is set from idHorario
          };
        });
        return nuevasEdiciones;
      });
    }
  }, [data?.alumnos, idHorario, setEdiciones]);

  if (isLoading) return <SkeletonNotas />;
  if (error)
    return <div className="text-red-500">Error al cargar los datos.</div>;
  if (!data?.alumnos?.length) return <SinAlumnos />;

  const seccionLetra = (seccion: number) =>
    ["", "A", "B", "C", "D"][seccion] || `#${seccion}`;

  return (
    <div className="p-8  max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 leading-tight">
            {data?.curso}{" "}
            <span className="text-blue-600">
              | Ciclo {data?.ciclo} - Sección {seccionLetra(data?.seccion)}
            </span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Gestión de calificaciones
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <DownloadExcel idHorario={Number(idHorario)} />
          <BackButton
            href="/paginas/dashboard/docente"
            title="Volver al panel"
            className="inline-flex items-center justify-center bg-blue-600 text-white font-medium rounded-md px-5 py-2.5 hover:bg-blue-700 transition-all shadow hover:shadow-md"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
        <NotasTable
          notas={data.alumnos as AlumnoExtendido[]}
          ediciones={ediciones}
          handleInputChange={handleInputChange}
          handleGuardar={handleGuardar}
        />
      </div>
      <div className="flex justify-end mt-4">
        <button
          onClick={handleGuardarTodo}
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2 rounded shadow transition-all"
        >
          Guardar notas
        </button>
      </div>
    </div>
  );
};

export default Page;
