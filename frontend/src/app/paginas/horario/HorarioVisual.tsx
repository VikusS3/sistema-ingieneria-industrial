"use client";

import HorarioSkeletonVisual from "@/src/app/components/horarios/HorarioSkeletonVisual";
import { HorarioEstados } from "@/src/app/constants/horarioEstados";
import { useHorarioActualizados } from "@/src/app/hooks/Horario/useHorarioActualizados";
import { useCurrentTime } from "@/src/app/lib/currentTime";
import Image from "next/image";

export default function HorarioVisual() {
  const { currentTime, date } = useCurrentTime();
  const { horarios, loading } = useHorarioActualizados();

  if (loading && horarios.length === 0) {
    return <HorarioSkeletonVisual />;
  }
  return (
    <div className="p-8 bg-white rounded-2xl shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div className="flex items-center mb-4 md:mb-0">
          <Image
            src="/logoPost.webp"
            alt="Horario de Clases"
            width={80}
            height={80}
            className="mr-4"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Horario de Clases{" "}
            <span className="block text-lg font-normal text-gray-500">
              {date}
            </span>
          </h1>
        </div>
        <div className="text-xl md:text-2xl text-gray-700 font-semibold">
          Hora Actual:{" "}
          <span className="font-bold text-indigo-600">{currentTime}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <label
          htmlFor="autoPaginate"
          className="flex items-center text-gray-700 font-medium"
        >
          <input
            type="checkbox"
            id="autoPaginate"
            className="mr-2 w-4 h-4 text-indigo-600 focus:ring-indigo-500"
          />
          Auto Paginación
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-indigo-700 text-white text-lg">
              <th className="py-4 px-4 text-left">Hora Inicio</th>
              <th className="py-4 px-4 text-left">Hora Fin</th>
              <th className="py-4 px-4 text-left">Curso</th>
              <th className="py-4 px-4 text-left">Grupo</th>
              <th className="py-4 px-4 text-left">Docente</th>
              <th className="py-4 px-4 text-left">Aula</th>
              <th className="py-4 px-4 text-left">Modalidad</th>
              {/* <th className="py-4 px-4 text-left">Estado</th> */}
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {horarios.map((horario) => (
              <tr
                key={horario.id_horario}
                className={`transition-colors duration-200 ${
                  horario.estado === HorarioEstados.FINALIZADO
                    ? "bg-red-200"
                    : horario.estado === HorarioEstados.EN_CURSO
                    ? "bg-green-200"
                    : "hover:bg-gray-50"
                }`}
              >
                <td className="py-4 px-4">{horario.hora_inicio}</td>
                <td className="py-4 px-4">{horario.hora_fin}</td>
                <td className="py-4 px-4">{horario.curso.nombre}</td>
                <td className="py-4 px-4">{horario.curso.seccion}</td>
                <td className="py-4 px-4">
                  {horario.docente.nombre} {horario.docente.apellido}
                </td>
                <td className="py-4 px-4">
                  {horario.aula?.nombre || "Virtual"}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      horario.modalidad === "virtual"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {horario.modalidad}
                  </span>
                </td>
                {/* <td className="py-4 px-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      horario.estado === HorarioEstados.EN_CURSO
                        ? "bg-green-200 text-green-800"
                        : horario.estado === HorarioEstados.FINALIZADO
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {horario.estado === HorarioEstados.EN_CURSO
                      ? "En Curso"
                      : horario.estado === HorarioEstados.FINALIZADO
                      ? "Finalizado"
                      : "Pendiente"}
                  </span>
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    /*
            <div className="p-6 bg-gray-50 rounded-lg shadow-lg">
      <div className="flex flex-row justify-start items-start w-full">
        <Image
          src="/logoPost.webp"
          alt="Horario de Clases"
          width={100}
          height={100}
          className="mx-auto"
        />
        <h1 className="font-semibold mr-20 w-full text-gray-800 mb-6 text-center text-3xl md:text-5xl">
          Horario de Clases {""} {date}
        </h1>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-5">
        <div className="flex justify-start mb-4 md:mb-0">
          <label htmlFor="autoPaginate" className="mr-2">
            Auto Paginación
          </label>
        </div>
        <div className="text-right text-gray-600 mb-4 md:mb-0 font-semibold text-xl md:text-3xl">
          Hora Actual: <span className="font-bold">{currentTime} </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md mt-1">
          <thead>
            <tr className="bg-indigo-900 text-indigo-100 uppercase text-xl leading-normal">
              <th className="py-3 px-6 text-left font-semibold">Hora Inicio</th>
              <th className="py-3 px-6 text-left font-semibold">Hora Fin</th>
              <th className="py-3 px-6 text-left font-semibold">Curso</th>
              <th className="py-3 px-6 text-left font-semibold">Seccion</th>
              <th className="py-3 px-6 text-left font-semibold">Docente</th>
              <th className="py-3 px-6 text-left font-semibold">Aula</th>
              <th className="py-3 px-6 text-left font-semibold">Modalidad</th>
              <th className="py-3 px-6 text-left font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-xl">
            {horarios.map((horario) => (
              <tr
                key={horario.id_horario}
                className={border-b border-gray-300 hover:bg-indigo-50 transition-colors duration-150 ${
                  horario.estado === HorarioEstados.FINALIZADO
                    ? "bg-red-100 hover:bg-red-100"
                    : horario.estado === HorarioEstados.EN_CURSO
                    ? "bg-green-100 hover:bg-green-100"
                    : ""
                }}
              >
                <td className="py-3 px-6 text-left">{horario.hora_inicio}</td>
                <td className="py-3 px-6 text-left">{horario.hora_fin}</td>
                <td className="py-3 px-6 text-left">{horario.curso.nombre}</td>
                <td className="py-3 px-6 text-left">{horario.curso.seccion}</td>
                <td className="py-3 px-6 text-left">
                  {horario.docente.nombre} {horario.docente.apellido}
                </td>
                <td className="py-3 px-6 text-left">{horario.aula.nombre} </td>
                <td className="py-3 px-6 text-left">
                  <span
                    className={px-3 py-1 rounded-full text-sm font-semibold ${
                      horario.modalidad === "virtual"
                        ? "bg-blue-200 text-blue-800"
                        : "bg-green-200 text-green-800"
                    }}
                  >
                    {horario.modalidad}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span
                    className={px-3 py-1 rounded-full text-sm font-semibold ${
                      horario.estado === HorarioEstados.EN_CURSO
                        ? "bg-green-200 text-green-800"
                        : horario.estado === HorarioEstados.FINALIZADO
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }}
                  >
                    {horario.estado === HorarioEstados.EN_CURSO
                      ? "En curso"
                      : horario.estado === HorarioEstados.FINALIZADO
                      ? "Finalizado"
                      : "Pendiente"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  */
  );
}
