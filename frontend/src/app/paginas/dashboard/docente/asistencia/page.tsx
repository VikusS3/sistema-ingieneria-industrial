/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useSearchParams } from "next/navigation";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";
import { ModalObservacion } from "@/src/app/components/asistenciaAlumnos/ModalObservacion";
import { PencilLine } from "lucide-react";
import { useAttendance } from "@/src/app/hooks/Asistencia/useAttendance";
import { AsistenciaItemUI } from "@/src/app/types/Asistensia";
import { WhitoutAlumnos } from "@/src/app/components/asistenciaAlumnos/WhitoutAlumnos";
import { ErrorAlumnos } from "@/src/app/components/asistenciaAlumnos/ErrorAlumnos";
import { useState } from "react";

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  const {
    data,
    isLoading,
    error,
    asistencias,
    semanaActual,
    setSemanaActual,
    toggleAsistencia,
    handleGuardarAsistencias,
    isSaving,
    setAsistencias,
  } = useAttendance(idHorario);

  const [modalData, setModalData] = useState<{
    alumnoIndex: number;
    semanaIndex: number;
    observacion: string;
  } | null>(null);

  const handleSaveObservacion = () => {
    if (modalData) {
      const { alumnoIndex, semanaIndex, observacion } = modalData;
      setAsistencias((prev) => {
        const copia = [...prev];
        copia[alumnoIndex].asistencias[semanaIndex].observacion = observacion;
        return copia;
      });
      setModalData(null); // Cierra el modal
    }
  };

  if (isLoading) return <SkeletonNotas />;
  if (error) return <ErrorAlumnos />;
  if (!data?.alumnos?.length && !isLoading) return <WhitoutAlumnos />;

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {data?.curso}
            <span className="block sm:inline text-primary ml-0 sm:ml-2 font-semibold">
              | Ciclo {data?.ciclo} - Sección {data?.seccion}
            </span>
          </h2>
          <p className="text-gray-500 mt-1 text-sm">Gestión de asistencia</p>
        </div>

        <BackButton
          href="/paginas/dashboard/docente"
          title="Volver al panel"
          className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white font-medium rounded-lg px-4 py-2.5 transition-all shadow-sm"
        />
      </div>

      {/*
          Seccion de guia de como usar la asistencia    
      */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <h3 className="text-lg font-semibold mb-2">
          Guia de como usar la asistencia
        </h3>
        <ul className="list-disc list-inside space-y-2">
          <li className="flex items-start">
            <span className="mr-2">1.</span>
            Seleccionar la semana que deseas marcar la asistencia
          </li>
          <li className="flex items-start">
            <span className="mr-2">2.</span>
            Para marcar asistencia, ausencia o justificado, solo debes hacer
            clic en el icono correspondiente (un click para marcar ausencia y
            dos clicks para marcar asistencia)
          </li>
          <li className="flex items-start">
            <span className="mr-2">3.</span>
            Al finalizar, presiona el boton &quot;Guardar asistencia&quot;
          </li>
        </ul>
      </div>
      {/* Toolbar: Selector + Botón */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-3">
          <label
            htmlFor="semana-select"
            className="text-sm font-medium text-gray-700"
          >
            Semana:
          </label>
          <select
            id="semana-select"
            value={semanaActual}
            onChange={(e) => setSemanaActual(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {[...Array(16)].map((_, i) => (
              <option key={i} value={i + 1}>
                Semana {i + 1}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleGuardarAsistencias}
          disabled={isSaving || semanaActual === null}
          className={`px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow transition-all duration-150 ${
            isSaving || semanaActual === null
              ? "opacity-50 cursor-not-allowed"
              : ""
          }`}
        >
          {semanaActual === null
            ? "Seleccione una semana para guardar"
            : isSaving
            ? "Guardando..."
            : "Guardar asistencia"}
        </button>
      </div>

      {/* Tabla de asistencia */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow">
        <table className="min-w-full table-auto text-sm text-gray-700">
          <thead className="bg-primary text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Alumno</th>
              {[...Array(16)].map((_, index) => (
                <th key={index} className="px-2 py-3 text-center">
                  {index + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {asistencias.map((alumno, idx) => (
              <tr key={alumno.cod_alumno} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{idx + 1}</td>
                <td className="px-4 py-2">{alumno.nombre_completo}</td>
                {alumno.asistencias.map(
                  (asistencia: AsistenciaItemUI, semanaIdx: number) => {
                    const { asistio, observacion } = asistencia;
                    const color =
                      asistio === true
                        ? "bg-green-100 text-green-700"
                        : asistio === false
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700";

                    return (
                      <td
                        key={semanaIdx}
                        className={`group px-4 py-2 text-center select-none cursor-pointer rounded relative
                        ${color}
                        ${
                          semanaIdx + 1 === semanaActual
                            ? "ring-2 ring-primary ring-offset-1"
                            : ""
                        }
                      `}
                        title={observacion ?? "Sin observación"}
                        onClick={() => toggleAsistencia(idx, semanaIdx)}
                      >
                        {asistio === true ? "✓" : asistio === false ? "✗" : "—"}

                        <div className="absolute top-1 right-1">
                          <button
                            className={`
      transition-opacity duration-200
      text-xs p-1 rounded-full
      ${
        observacion
          ? "text-blue-600 opacity-100"
          : "text-gray-400 opacity-0 group-hover:opacity-100"
      }
      bg-white shadow hover:shadow-md
    `}
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalData({
                                alumnoIndex: idx,
                                semanaIndex: semanaIdx,
                                observacion: observacion ?? "",
                              });
                            }}
                            title={
                              observacion
                                ? "Editar observación"
                                : "Agregar observación"
                            }
                            aria-label="Agregar o editar observación"
                          >
                            <PencilLine size={12} />
                          </button>
                        </div>
                      </td>
                    );
                  }
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <ModalObservacion
          isOpen={modalData !== null}
          observacion={modalData?.observacion ?? ""}
          onChange={(value) =>
            setModalData((prev) =>
              prev ? { ...prev, observacion: value } : prev
            )
          }
          onClose={() => setModalData(null)}
          onSave={handleSaveObservacion}
        />
      </div>
    </div>
  );
};

export default Page;
