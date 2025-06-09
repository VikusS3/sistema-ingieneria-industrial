/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useSearchParams } from "next/navigation";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { useAlumnosConAsistencia } from "@/src/app/hooks/Asistencia/useAsistencias";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";
import { useState, useEffect } from "react";
import { Asistencia } from "@/src/app/types/Asistensia";

const estados = [null, true, false]; // —, ✓, ✗

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  const { data, isLoading, error } = useAlumnosConAsistencia(idHorario);

  const [asistencias, setAsistencias] = useState<any[]>([]);

  // Inicializa el estado local una vez cargado `data`
  useEffect(() => {
    if (data?.alumnos?.length) {
      const alumnosConAsistencias = data.alumnos.map((alumno) => ({
        ...alumno,
        asistencias: [...Array(16)].map((_, i) => {
          const found = alumno.asistencias.find((a) => a.semana === i + 1);
          return {
            semana: i + 1,
            asistio:
              found?.asistio === true ? 1 : found?.asistio === false ? 0 : null,
            observacion: found?.observacion ?? null,
          };
        }),
      }));
      setAsistencias(alumnosConAsistencias);
    }
  }, [data]);

  const toggleAsistencia = (alumnoIndex: number, semanaIndex: number) => {
    setAsistencias((prev) => {
      const copia = [...prev];
      const actual = copia[alumnoIndex].asistencias[semanaIndex];
      const estadoActual = actual.asistio;
      const nuevoEstado =
        estados[(estados.indexOf(estadoActual) + 1) % estados.length];
      actual.asistio = nuevoEstado;
      return copia;
    });
  };

  if (isLoading) return <SkeletonNotas />;
  if (error)
    return <div className="text-red-500">Error al cargar los datos.</div>;
  if (!data?.alumnos?.length)
    return <div className="text-yellow-500">No hay alumnos registrados.</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 leading-tight">
            {data?.curso}{" "}
            <span className="text-blue-600">
              | Ciclo {data?.ciclo} - Sección {data?.seccion}
            </span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm">Gestión de asistencia</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <BackButton
            href="/paginas/dashboard/docente"
            title="Volver al panel"
            className="inline-flex items-center justify-center bg-blue-600 text-white font-medium rounded-md px-5 py-2.5 hover:bg-blue-700 transition-all shadow hover:shadow-md"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
        <table className="min-w-full table-auto text-sm text-left text-gray-700">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Alumno</th>
              {[...Array(16)].map((_, index) => (
                <th key={index} className="px-2 py-2 text-center">
                  {index + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {asistencias.map((alumno, idx) => (
              <tr
                key={alumno.cod_alumno}
                className="border-b hover:bg-gray-100"
              >
                <td className="px-4 py-2 font-semibold">{idx + 1}</td>
                <td className="px-4 py-2">{alumno.nombre_completo}</td>
                {alumno.asistencias.map(
                  (asistencia: Asistencia, semanaIdx: number) => {
                    const { asistio, observacion } = asistencia;
                    const color =
                      asistio === true
                        ? "bg-green-100 text-green-800"
                        : asistio === false
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800";

                    return (
                      <td
                        key={semanaIdx}
                        className={`px-2 py-1 text-center cursor-pointer rounded select-none ${color}`}
                        title={observacion ?? "Sin observación"}
                        onClick={() => toggleAsistencia(idx, semanaIdx)}
                      >
                        {asistio === true ? "✓" : asistio === false ? "✗" : "—"}
                      </td>
                    );
                  }
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page;
