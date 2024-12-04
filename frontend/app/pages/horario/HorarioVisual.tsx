"use client";

import HorarioSkeletonVisual from "@/app/components/horarios/HorarioSkeletonVisual";
import { HorarioEstados } from "@/app/constants/horarioEstados";
import { useHorarioVisual } from "@/app/hooks/Horario/useHorarioVisual";
import Image from "next/image";
import { useState } from "react";

export default function HorarioVisual() {
  const [autoPaginate, setAutoPaginate] = useState(false);
  const {
    horarios,
    loading,
    currentPage,
    totalPages,
    handlePageChange,
    date,
    currentTime,
  } = useHorarioVisual(autoPaginate);

  const handleAutoPaginate = () => {
    const newAutoPaginate = !autoPaginate;
    setAutoPaginate(newAutoPaginate);
  };

  if (loading) {
    return <HorarioSkeletonVisual />;
  }
  return (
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

      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex justify-start mb-4 md:mb-0">
          <label htmlFor="autoPaginate" className="mr-2">
            Auto Paginación
          </label>
          <input
            type="checkbox"
            id="autoPaginate"
            checked={autoPaginate}
            onChange={handleAutoPaginate}
          />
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
                className={`border-b border-gray-300 hover:bg-indigo-50 transition-colors duration-150 ${
                  horario.estado === HorarioEstados.FINALIZADO
                    ? "bg-red-100"
                    : horario.estado === HorarioEstados.EN_CURSO
                    ? "bg-green-100"
                    : ""
                }`}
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
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      horario.modalidad === "virtual"
                        ? "bg-blue-200 text-blue-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    {horario.modalidad}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      horario.estado === HorarioEstados.EN_CURSO
                        ? "bg-green-200 text-green-800"
                        : horario.estado === HorarioEstados.FINALIZADO
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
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
      <div className="mt-4 flex justify-center space-x-2">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageChange(index + 1)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ease-in-out 
      ${
        currentPage === index + 1
          ? "bg-blue-600 text-white shadow-md"
          : "bg-gray-200 text-gray-800 hover:bg-blue-500 hover:text-white"
      }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
