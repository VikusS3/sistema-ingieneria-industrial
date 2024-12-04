"use client";
import { useCurrentTime } from "@/app/lib/currentTime";
import { CursoHorario } from "@/app/types";
import { useMarcacion } from "@/app/hooks/Marcacion/useMarcacion";
import { useEffect } from "react";
import { HorarioEstados } from "@/app/constants/horarioEstados";

export default function Perfil({
  cursos: initialCursos,
  loading,
}: {
  docente: string | null;
  cursos: CursoHorario[];
  loading: boolean;
}) {
  const { currentTime } = useCurrentTime();
  const {
    cursos,
    loading: marcacionLoading,
    confirmarMarcacion,
    setCursos,
  } = useMarcacion(initialCursos);

  useEffect(() => {
    setCursos(initialCursos);
  }, [initialCursos, setCursos]);

  return (
    <div className="container mx-auto p-6 bg-white rounded-lg shadow-xl">
      <h2 className="text-4xl font-bold mb-8 text-center text-indigo-700">
        {currentTime}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center">
          <div
            className="spinner-border animate-spin inline-block w-10 h-10 border-4 rounded-full border-t-indigo-600 border-gray-200"
            role="status"
          >
            <span className="sr-only">Cargando...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Mostrar lista de cursos */}
          <div>
            <h2 className="text-3xl font-semibold mb-6 text-gray-800">
              Cursos Disponibles
            </h2>
            {cursos.length > 0 ? (
              <ul className="space-y-6">
                {cursos.map((curso, index) => (
                  <li
                    key={index}
                    className="p-6 bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-100 rounded-lg shadow-md hover:shadow-xl transition duration-300 ease-in-out"
                  >
                    <h3 className="text-2xl font-semibold text-indigo-700">
                      {curso.curso}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      <strong className="text-gray-800">Día:</strong>{" "}
                      {curso.dia}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800">Hora de inicio:</strong>{" "}
                      {curso.hora_inicio}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800">Hora de fin:</strong>{" "}
                      {curso.hora_fin}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800">Modalidad:</strong>{" "}
                      {curso.modalidad}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800">Estado:</strong>{" "}
                      {curso.estado === HorarioEstados.EN_CURSO
                        ? "En curso"
                        : curso.estado === HorarioEstados.FINALIZADO
                        ? "Finalizado"
                        : "Pendiente"}
                    </p>
                    <div className="flex space-x-4 mt-4">
                      <button
                        onClick={() =>
                          confirmarMarcacion(
                            curso.id_horario.toString(),
                            HorarioEstados.EN_CURSO
                          )
                        }
                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition duration-300 ease-in-out"
                        disabled={marcacionLoading}
                      >
                        Marcar como en curso
                      </button>
                      <button
                        onClick={() =>
                          confirmarMarcacion(
                            curso.id_horario.toString(),
                            HorarioEstados.FINALIZADO
                          )
                        }
                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out"
                        disabled={marcacionLoading}
                      >
                        Marcar como finalizado
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-700 mt-4">
                No se encontraron cursos disponibles para este docente.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
