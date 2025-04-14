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
}: {
  docente: string;
  cursos: CursoHorario[];
  loading: boolean;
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
    horaFin,
    horaInicio,
    habilitarInicio,
    cursosMarcados,
    esCursoMarcado,
  } = useMarcacion();

  useEffect(() => {
    setCursos(initialCursos);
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

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">
        {currentTime}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full" />
        </div>
      ) : (
        <>
          <h3 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Bienvenido, <span className="text-indigo-600">{docente}</span>
          </h3>

          {cursos.length > 0 ? (
            <ul className="space-y-6">
              {cursosOrdenados.map((curso, index) => {
                const puedeIniciar =
                  esDiaCorrecto(curso.dia) &&
                  habilitarInicio(curso.hora_inicio);
                const puedeFinalizar =
                  esDiaCorrecto(curso.dia) && habilitarFin(curso.hora_fin);

                return (
                  <li
                    key={index}
                    className="bg-gray-50 border border-gray-300 rounded-2xl p-6 shadow-md transition hover:shadow-lg"
                  >
                    <div className="mb-4">
                      <h4 className="text-2xl font-extrabold text-center text-indigo-700 mb-3 drop-shadow-sm">
                        {curso.curso.nombre}
                      </h4>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4 text-lg text-gray-700 text-center">
                        <div className="flex items-center gap-2">
                          <Clock className="text-indigo-500" size={20} />
                          <span className="font-semibold">
                            {curso.hora_inicio} - {curso.hora_fin} HRS
                          </span>
                        </div>
                        <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1 rounded-full">
                          Aula: {curso.aula}
                        </span>
                      </div>
                    </div>

                    <div className="text-base text-gray-700 mt-6 space-y-1 px-2">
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
                        <strong>Estado:</strong>{" "}
                        <span
                          className={`inline-block px-3 py-1 rounded-full font-medium text-sm ${
                            curso.estado === HorarioEstados.EN_CURSO
                              ? "bg-yellow-100 text-yellow-800"
                              : curso.estado === HorarioEstados.FINALIZADO
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {curso.estado === HorarioEstados.EN_CURSO
                            ? "Clase en curso"
                            : curso.estado === HorarioEstados.FINALIZADO
                            ? "Clase finalizada"
                            : "Pendiente"}
                        </span>
                      </p>
                    </div>
                    <div className="mt-4 px-2 text-sm text-gray-600">
                      <p>
                        <strong>Hora de inicio (marcación):</strong>{" "}
                        {horaInicio}
                      </p>
                      <p>
                        <strong>Hora de fin (marcación):</strong> {horaFin}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:space-x-4 gap-4 mt-6">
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
                        className={`flex items-center justify-center gap-2 text-lg px-6 py-3 rounded-lg font-bold transition ${
                          puedeIniciar &&
                          !esCursoMarcado(curso.id_horario.toString())
                            ? "bg-yellow-500 text-white hover:bg-yellow-600"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                        }`}
                        disabled={
                          !puedeIniciar ||
                          esCursoMarcado(curso.id_horario.toString()) ||
                          marcacionLoading
                        }
                      >
                        <Clock size={20} />
                        Iniciar clase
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
                        className={`flex items-center justify-center gap-2 text-lg px-6 py-3 rounded-lg font-bold transition ${
                          puedeFinalizar &&
                          cursosMarcados[curso.id_horario.toString()] ===
                            HorarioEstados.EN_CURSO
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                        }`}
                        disabled={
                          !puedeFinalizar ||
                          cursosMarcados[curso.id_horario.toString()] !==
                            HorarioEstados.EN_CURSO ||
                          marcacionLoading
                        }
                      >
                        <CheckCircle size={20} />
                        Finalizar clase
                      </button>

                      <button
                        onClick={() =>
                          handleNavigattionHistorial(
                            curso.curso.id_curso.toString()
                          )
                        }
                        className="flex items-center justify-center gap-2 text-lg px-6 py-3 rounded-lg font-bold transition bg-blue-600 text-white hover:bg-blue-700"
                      >
                        <CheckCircle size={20} />
                        Ver Historial
                      </button>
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
