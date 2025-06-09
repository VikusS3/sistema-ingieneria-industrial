"use client";
import { useEffect } from "react";
import { HorarioEstados } from "@/src/app/constants/horarioEstados";
import { CursoHorario } from "@/src/app/types/Curso";
import { useCurrentTime } from "@/src/app/lib/currentTime";
import { useMarcacion } from "@/src/app/hooks/Marcacion/useMarcacion";
import { CheckCircle, Clock } from "lucide-react"; // Íconos opcionales
import { useNavigateTo } from "../../utils/navigationUtils";

export default function Perfil({
  docente,
  cursos: initialCursos,
  loading,
  refetchCursos,
}: {
  docente: string;
  cursos: CursoHorario[];
  loading: boolean;
  refetchCursos: () => Promise<void>;
}) {
  const { currentTime } = useCurrentTime(); // Asegúrate de que se actualice cada minuto
  const { navigateTo } = useNavigateTo();
  const {
    cursos,
    loading: marcacionLoading,
    confirmarMarcacion,
    setCursos,
    habilitarFin,
    esDiaCorrecto,
    habilitarInicio,
    cursosMarcados,
    esCursoMarcado,
  } = useMarcacion();

  useEffect(() => {
    if (initialCursos.length > 0) {
      setCursos(initialCursos);
    }
  }, [initialCursos, setCursos]);

  const obtenerDiaActual = () =>
    new Date()
      .toLocaleDateString("es-PE", { weekday: "long" })
      .normalize("NFD") // elimina acentos
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const diaActual = obtenerDiaActual();

  const cursosOrdenados = [...cursos].sort((a, b) => {
    const diaA = a.dia
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const diaB = b.dia
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    const esHoyA = diaA === diaActual;
    const esHoyB = diaB === diaActual;

    if (esHoyA && !esHoyB) return -1;
    if (!esHoyA && esHoyB) return 1;
    return 0;
  });

  const handleNavigattionHistorial = (id_curso: string) => {
    navigateTo(`/paginas/dashboard/docente/historial/?id=${id_curso}`);
  };

  const handleNavigattionNotas = (id_horario: string) => {
    navigateTo(`/paginas/dashboard/docente/notas/?id_horario=${id_horario}`);
  };

  const handleNavigattionAsistencia = (id_horario: string) => {
    navigateTo(
      `/paginas/dashboard/docente/asistencia/?id_horario=${id_horario}`
    );
  };

  return (
    <div className="max-w-5xl mx-auto p-6 sm:p-10 bg-white rounded-3xl shadow-xl space-y-8">
      <h2 className="text-5xl font-extrabold text-center text-indigo-700">
        {currentTime ?? "Cargando..."}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full" />
        </div>
      ) : (
        <>
          <div className="text-center space-y-3">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800">
              Bienvenido, <span className="text-indigo-600">{docente}</span>
            </h3>

            <button
              onClick={() => refetchCursos()}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-full shadow transition"
            >
              🔄 Actualizar Lista
            </button>
          </div>

          {cursos.length > 0 ? (
            <ul className="space-y-6">
              {cursosOrdenados.map((curso, index) => {
                const puedeIniciar =
                  esDiaCorrecto(curso.dia) &&
                  habilitarInicio(curso.hora_inicio);
                const puedeFinalizar =
                  esDiaCorrecto(curso.dia) && habilitarFin(curso.hora_fin);

                const estadoColor =
                  curso.estado === HorarioEstados.EN_CURSO
                    ? "bg-yellow-100 text-yellow-800"
                    : curso.estado === HorarioEstados.FINALIZADO
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-200 text-gray-700";

                return (
                  <li
                    key={index}
                    className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-indigo-700 text-center sm:text-left mb-3">
                          {curso.curso.nombre}
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-gray-700 mb-4">
                          <p>
                            <strong>Día:</strong> {curso.dia}
                          </p>
                          <p>
                            <strong>Modalidad:</strong> {curso.modalidad}
                          </p>
                          <p>
                            <strong>Semestre:</strong> {curso.semestre}
                          </p>
                          <p>
                            <strong>Aula:</strong> {curso.aula}
                          </p>
                          <p>
                            <strong>Horario:</strong> {curso.hora_inicio} -{" "}
                            {curso.hora_fin}
                          </p>
                          <p>
                            <strong>Estado:</strong>{" "}
                            <span
                              className={`inline-block px-3 py-1 rounded-full font-medium text-sm ${estadoColor}`}
                            >
                              {curso.estado === HorarioEstados.EN_CURSO
                                ? "Clase en curso"
                                : curso.estado === HorarioEstados.FINALIZADO
                                ? "Clase finalizada"
                                : "Pendiente"}
                            </span>
                          </p>
                        </div>
                        {/* Información de marcación si existe */}
                        {cursosMarcados[curso.id_horario.toString()] && (
                          <div className="text-sm text-gray-600 mt-2 space-y-1">
                            {cursosMarcados[curso.id_horario.toString()]
                              .horaInicio && (
                              <p>
                                🕒 <strong>Inicio registrado:</strong>{" "}
                                {
                                  cursosMarcados[curso.id_horario.toString()]
                                    .horaInicio
                                }
                              </p>
                            )}
                            {cursosMarcados[curso.id_horario.toString()]
                              .horaFin && (
                              <p>
                                ✅ <strong>Fin registrado:</strong>{" "}
                                {
                                  cursosMarcados[curso.id_horario.toString()]
                                    .horaFin
                                }
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col space-y-4 w-full sm:w-auto sm:items-end">
                        <button
                          onClick={() =>
                            confirmarMarcacion(
                              curso.id_horario.toString(),
                              HorarioEstados.EN_CURSO,
                              new Date().toLocaleTimeString("es-PE", {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                              })
                            )
                          }
                          className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-white transition ${
                            puedeIniciar &&
                            !esCursoMarcado(curso.id_horario.toString())
                              ? "bg-yellow-500 hover:bg-yellow-600"
                              : "bg-gray-300 text-gray-600 cursor-not-allowed"
                          }`}
                          disabled={
                            !puedeIniciar ||
                            esCursoMarcado(curso.id_horario.toString()) ||
                            marcacionLoading
                          }
                          aria-label="Iniciar clase"
                        >
                          <Clock size={18} />
                          Iniciar Clase
                        </button>

                        <button
                          onClick={() =>
                            confirmarMarcacion(
                              curso.id_horario.toString(),
                              HorarioEstados.FINALIZADO,
                              new Date().toLocaleTimeString("es-PE", {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                              })
                            )
                          }
                          className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-white transition ${
                            puedeFinalizar &&
                            esCursoMarcado(curso.id_horario.toString()) &&
                            cursosMarcados[curso.id_horario.toString()]
                              .estado === HorarioEstados.EN_CURSO
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-gray-300 text-gray-600 cursor-not-allowed"
                          }`}
                          disabled={
                            !puedeFinalizar ||
                            !esCursoMarcado(curso.id_horario.toString()) ||
                            marcacionLoading
                          }
                          aria-label="Finalizar clase"
                        >
                          <CheckCircle size={18} />
                          Finalizar Clase
                        </button>

                        <div className="flex flex-row space-x-4 w-full sm:w-auto sm:items-end">
                          <button
                            onClick={() =>
                              handleNavigattionHistorial(
                                curso.curso.id_curso.toString()
                              )
                            }
                            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                            aria-label="Ver historial"
                          >
                            📘 Historial
                          </button>
                          <button
                            onClick={() =>
                              handleNavigattionNotas(
                                curso.id_horario.toString()
                              )
                            }
                            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                            aria-label="Ver notas"
                          >
                            📊 Notas Finales
                          </button>
                          <button
                            onClick={() =>
                              handleNavigattionAsistencia(
                                curso.id_horario.toString()
                              )
                            }
                            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                            aria-label="Ver notas"
                          >
                            📊 Asistencia
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-center text-gray-700 text-lg mt-6">
              No tienes cursos programados por el momento.
            </p>
          )}
        </>
      )}
    </div>
  );
}
