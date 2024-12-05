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

  //funcion para comparar el currentTime con la hora de inicio para habilitar el boton de marcar como en curso haciendo que este se pueda 15 minutos antes de la hora de inicio
  const compararHoras = (horaInicio: string) => {
    const horaInicioCurso = new Date(
      new Date().toDateString() + " " + horaInicio
    );
    const horaActual = new Date();
    const diferencia = horaInicioCurso.getTime() - horaActual.getTime();
    return diferencia <= 900000 && diferencia >= 0;
  };

  //funcion para comparar el currentime con la hora de fin para habilitar el boton de marcar como finalizado
  const compararHoraFin = (horaFin: string) => {
    const horaFinCurso = new Date(new Date().toDateString() + " " + horaFin);
    const horaActual = new Date();
    return horaActual >= horaFinCurso;
  };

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
                        onClick={() => {
                          confirmarMarcacion(
                            curso.id_horario.toString(),
                            HorarioEstados.EN_CURSO
                          );
                        }}
                        className={`px-4 py-2 rounded-lg transition duration-300 ease-in-out ${
                          curso.estado === HorarioEstados.EN_CURSO
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : compararHoras(curso.hora_inicio)
                            ? "bg-yellow-500 text-white hover:bg-yellow-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                        disabled={
                          marcacionLoading ||
                          curso.estado === HorarioEstados.EN_CURSO ||
                          !compararHoras(curso.hora_inicio)
                        }
                      >
                        Marcar como en curso
                      </button>
                      <button
                        onClick={() => {
                          confirmarMarcacion(
                            curso.id_horario.toString(),
                            HorarioEstados.FINALIZADO
                          );
                        }}
                        className={`px-4 py-2 rounded-lg transition duration-300 ease-in-out ${
                          curso.estado === HorarioEstados.FINALIZADO
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : !compararHoraFin(curso.hora_fin)
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : "bg-green-500 text-white hover:bg-green-600"
                        }`}
                        disabled={
                          marcacionLoading ||
                          curso.estado === HorarioEstados.FINALIZADO ||
                          !compararHoraFin(curso.hora_fin)
                        }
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
