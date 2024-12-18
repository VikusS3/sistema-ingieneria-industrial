import { useEffect } from "react";
import { HorarioEstados } from "@/src/app/constants/horarioEstados";
import { CursoHorario } from "@/src/app/types";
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
        <div>
          <h2 className="text-3xl font-semibold mb-6 text-gray-800">
            Cursos Disponibles {docente}
          </h2>
          {cursos.length > 0 ? (
            <ul className="space-y-6">
              {cursos.map((curso, index) => (
                <li
                  key={index}
                  className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 ease-in-out border border-gray-200"
                >
                  <h3 className="text-2xl font-semibold text-indigo-600">
                    {curso.curso}
                  </h3>
                  <p className="text-gray-700 mt-2">
                    <strong className="text-gray-900">Día:</strong> {curso.dia}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Hora de inicio:</strong>{" "}
                    {curso.hora_inicio}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Hora de fin:</strong>{" "}
                    {curso.hora_fin}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Aula:</strong>{" "}
                    {curso.aula}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Docente:</strong>{" "}
                    {curso.semestre}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Modalidad:</strong>{" "}
                    {curso.modalidad}
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Estado:</strong>{" "}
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
      )}
    </div>
  );
}
