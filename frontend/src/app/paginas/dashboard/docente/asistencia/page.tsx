/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useSearchParams } from "next/navigation";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import {
  useAlumnosConAsistencia,
  useGuardarAsistencia,
} from "@/src/app/hooks/Asistencia/useAsistencias";
import { SkeletonNotas } from "@/src/app/components/skeletons/SkeletonNotas";
import { useState, useEffect, useRef } from "react";

import Swal from "sweetalert2";

import {
  AlumnoConAsistenciasUI,
  AsistenciaItemUI,
  AsistenciasPayload,
} from "@/src/app/types/Asistensia";
import { estados } from "@/src/app/constants/asistencia";
import { ModalObservacion } from "@/src/app/components/asistenciaAlumnos/ModalObservacion";

const Page = () => {
  const searchParams = useSearchParams();
  const idHorario = searchParams.get("id_horario") ?? "";

  const { data, isLoading, error } = useAlumnosConAsistencia(idHorario);
  const { mutate: guardarAsistencia, isPending: isSaving } =
    useGuardarAsistencia(idHorario);

  const [asistencias, setAsistencias] = useState<AlumnoConAsistenciasUI[]>([]);
  const [semanaActual, setSemanaActual] = useState<number>(1);

  const isInitialized = useRef(false);

  useEffect(() => {
    if (Array.isArray(data?.alumnos) && data.alumnos.length > 0) {
      const alumnosConAsistencias = data.alumnos.map((alumno: any) => ({
        ...alumno,
        asistencias: [...Array(16)].map((_, i) => {
          const found = alumno.asistencias.find(
            (a: AsistenciaItemUI) => a.semana === i + 1
          );
          return {
            semana: i + 1,
            asistio:
              found?.asistio === true
                ? true
                : found?.asistio === false
                ? false
                : null,
            observacion: found?.observacion ?? null,
          };
        }),
      }));
      setAsistencias(alumnosConAsistencias);
      isInitialized.current = true;
    }
  }, [data]);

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

  const handleGuardarAsistencias = () => {
    const asistenciasSemana = asistencias
      .map((alumno) => {
        const asistenciaSemana = alumno.asistencias.find(
          (a: AsistenciaItemUI) => a.semana === semanaActual
        );
        return {
          cod_alumno: String(alumno.cod_alumno),
          // Asegúrate de enviar null si el estado es null (sin marcar)
          asistio: asistenciaSemana?.asistio,
          observacion: asistenciaSemana?.observacion ?? null,
        };
      })
      .filter((a) => a.asistio !== undefined && a.asistio !== null); // Solo envía los que tienen un estado definido

    if (asistenciasSemana.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "No hay asistencias marcadas para esta semana",
      });
      return;
    }

    const payload: AsistenciasPayload = {
      id_horario: parseInt(idHorario),
      semana: semanaActual,
      asistencias: asistenciasSemana.map((a) => ({
        cod_alumno: a.cod_alumno,
        asistio: a.asistio === undefined ? null : a.asistio,
        observacion: a.observacion ?? null,
      })),
    };

    guardarAsistencia(payload);
  };

  const toggleAsistencia = (alumnoIndex: number, semanaIndex: number) => {
    setAsistencias((prev) => {
      const copia = [...prev];
      const actual = copia[alumnoIndex].asistencias[semanaIndex];
      const estadoActual = actual.asistio; // Esto será null, true o false
      // Encuentra el índice del estado actual en `estados` y avanza al siguiente
      const nuevoEstadoIndex =
        (estados.indexOf(estadoActual) + 1) % estados.length;
      const nuevoEstado = estados[nuevoEstadoIndex];

      actual.asistio = nuevoEstado;
      return copia;
    });
  };

  if (isLoading) return <SkeletonNotas />;
  if (error)
    return <div className="text-red-500">Error al cargar los datos.</div>;
  if (!data?.alumnos?.length && !isLoading)
    // Asegúrate de que no haya alumnos y no esté cargando
    return <div className="text-yellow-500">No hay alumnos registrados.</div>;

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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6V4m0 2a2 2 0 110-4h-1.5a2 2 0 01-1.415 2.214V6m0 0a2 2 0 00-2 2v2a2 2 0 002 2h1.5a2 2 0 002-2V8m0 0a2 2 0 00-2-2h-1.5a2 2 0 01-1.415-1.914V8m0 0a2 2 0 002 2v2a2 2 0 002-2h1.5a2 2 0 002 2v-2m-4 0a2 2 0 00-2 2V8m0 0a2 2 0 002-2h-1.5a2 2 0 01-1.415-1.914V12a2 2 0 011.415-2.214"
              />
            </svg>
            Seleccionar la semana que deseas marcar la asistencia
          </li>
          <li className="flex items-start">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2m-5 0a2 2 0 01-2 2v1m-1-1H9m2 0h6M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 01-2 2v14a2 2 0 002 2z"
              />
            </svg>
            Para marcar asistencia, ausencia o justificado, solo debes hacer
            clic en el icono correspondiente (un click para marcar ausencia y
            dos clicks para marcar asistencia)
          </li>
          <li className="flex items-start">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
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
                        className={`group px-4 py-2 text-center select-none cursor-pointer rounded relative ${color}`}
                        title={observacion ?? "Sin observación"}
                        onClick={() => toggleAsistencia(idx, semanaIdx)}
                      >
                        {asistio === true ? "✓" : asistio === false ? "✗" : "—"}

                        <div className="absolute top-1 right-1">
                          <button
                            className={`
        opacity-0 group-hover:opacity-100 transition-opacity duration-200 
        text-xs p-1 rounded-full
        ${observacion ? "text-blue-600" : "text-gray-400 hover:text-blue-500"}
        bg-white shadow hover:shadow-md
      `}
                            onClick={(e) => {
                              e.stopPropagation(); // Evita cambiar asistencia al hacer clic en el botón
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
                            📝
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
