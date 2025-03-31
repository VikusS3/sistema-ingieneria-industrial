import { useEffect } from "react";
import { HorarioEstados } from "@/src/app/constants/horarioEstados";
import { CursoHorario } from "@/src/app/types/Curso";
import { useCurrentTime } from "@/src/app/lib/currentTime";
import { useMarcacion } from "@/src/app/hooks/Marcacion/useMarcacion";

export default function Perfil({
  docente,
  cursos: initialCursos,
  loading,
}: {
  docente: string;
  cursos: CursoHorario[];
  loading: boolean;
}) {
  const { currentTime } = useCurrentTime(); // Asegúrate de que se actualice cada minuto
  const {
    cursos,
    loading: marcacionLoading,
    confirmarMarcacion,
    setCursos,
    habilitarFin,
    esDiaCorrecto,
    habilitarInicio,
  } = useMarcacion(initialCursos);

  useEffect(() => {
    setCursos(initialCursos);
  }, [initialCursos, setCursos]);

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white rounded-2xl shadow-2xl">
      <h2 className="text-5xl font-bold mb-10 text-center text-indigo-700 tracking-tight">
        {currentTime}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div
            className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"
            role="status"
          >
            <span className="sr-only">Cargando...</span>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-3xl font-semibold mb-8 text-gray-900 border-b pb-4">
            Cursos Programados -{" "}
            <span className="text-indigo-600">{docente}</span>
          </h2>
          {cursos.length > 0 ? (
            <ul className="space-y-8">
              {cursos.map((curso, index) => (
                <li
                  key={index}
                  className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition duration-300 ease-in-out border border-gray-200"
                >
                  <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
                    {curso.curso}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700 text-base">
                    <p>
                      <strong className="text-gray-900">Día:</strong>{" "}
                      {curso.dia}
                    </p>
                    <p>
                      <strong className="text-gray-900">Hora de inicio:</strong>{" "}
                      {curso.hora_inicio}
                    </p>
                    <p>
                      <strong className="text-gray-900">Hora de fin:</strong>{" "}
                      {curso.hora_fin}
                    </p>
                    <p>
                      <strong className="text-gray-900">Aula:</strong>{" "}
                      {curso.aula}
                    </p>
                    <p>
                      <strong className="text-gray-900">Semestre:</strong>{" "}
                      {curso.semestre}
                    </p>
                    <p>
                      <strong className="text-gray-900">Modalidad:</strong>{" "}
                      {curso.modalidad}
                    </p>
                    <p className="md:col-span-2">
                      <strong className="text-gray-900">Estado:</strong>{" "}
                      <span
                        className={`inline-block px-2 py-1 rounded-md text-sm font-medium ${
                          curso.estado === HorarioEstados.EN_CURSO
                            ? "bg-yellow-100 text-yellow-700"
                            : curso.estado === HorarioEstados.FINALIZADO
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {curso.estado === HorarioEstados.EN_CURSO
                          ? "En curso"
                          : curso.estado === HorarioEstados.FINALIZADO
                          ? "Finalizado"
                          : "Pendiente"}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:space-x-4 mt-6 space-y-4 sm:space-y-0">
                    <button
                      onClick={() =>
                        confirmarMarcacion(
                          curso.id_horario.toString(),
                          HorarioEstados.EN_CURSO
                        )
                      }
                      className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${
                        esDiaCorrecto(curso.dia) &&
                        habilitarInicio(curso.hora_inicio)
                          ? "bg-yellow-500 text-white hover:bg-yellow-600"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                      disabled={
                        marcacionLoading ||
                        curso.estado === HorarioEstados.EN_CURSO ||
                        !habilitarInicio(curso.hora_inicio) ||
                        !esDiaCorrecto(curso.dia)
                      }
                    >
                      Iniciar clase
                    </button>
                    <button
                      onClick={() =>
                        confirmarMarcacion(
                          curso.id_horario.toString(),
                          HorarioEstados.FINALIZADO
                        )
                      }
                      className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${
                        curso.estado === HorarioEstados.FINALIZADO
                          ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                          : habilitarFin(curso.hora_fin)
                          ? "bg-green-500 text-white hover:bg-green-600"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                      disabled={
                        marcacionLoading ||
                        curso.estado === HorarioEstados.FINALIZADO ||
                        !habilitarFin(curso.hora_fin) ||
                        !esDiaCorrecto(curso.dia)
                      }
                    >
                      Finalizar clase
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-700 mt-4 text-center text-lg">
              No se encontraron cursos disponibles para este docente.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
