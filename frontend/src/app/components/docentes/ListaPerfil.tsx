import { HorarioEstados } from "@/src/app/constants/horarioEstados";
import { CursoHorario } from "@/src/app/types/Curso";
import { CheckCircle, Clock } from "lucide-react"; // Íconos opcionales
import { CursoMarcado } from "@/src/app/types/Curso";
import { useNavigateTo } from "../../utils/navigationUtils";

export const ListaPerfil = ({
  cursosOrdenados,
  cursosMarcados,
  esCursoMarcado,
  confirmarMarcacion,
  marcacionLoading,
  habilitarFin,
  esDiaCorrecto,
  habilitarInicio,
}: {
  cursosOrdenados: CursoHorario[];
  cursosMarcados: Record<string, CursoMarcado>;
  esCursoMarcado: (id: string) => boolean;
  confirmarMarcacion: (
    id: string,
    estado: string,
    horaInicio: string
  ) => Promise<void>;
  marcacionLoading: boolean;
  habilitarFin: (horaFin: string) => boolean;
  esDiaCorrecto: (dia: string) => boolean;
  habilitarInicio: (horaInicio: string) => boolean;
}) => {
  const { navigateTo } = useNavigateTo();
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
    <ul className="space-y-8">
      {cursosOrdenados.map((curso, index) => {
        const puedeIniciar =
          esDiaCorrecto(curso.dia) && habilitarInicio(curso.hora_inicio);
        const puedeFinalizar =
          esDiaCorrecto(curso.dia) && habilitarFin(curso.hora_fin);

        const estadoColor =
          curso.estado === HorarioEstados.EN_CURSO
            ? "bg-yellow-100 text-yellow-800"
            : curso.estado === HorarioEstados.FINALIZADO
            ? "bg-green-100 text-green-800"
            : "bg-gray-100 text-gray-600";

        const cursoMarcado = cursosMarcados[curso.id_horario.toString()];

        return (
          <li
            key={index}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-8">
              <div className="flex-1 space-y-3">
                <h4 className="text-2xl font-bold text-indigo-700 text-center sm:text-left">
                  {curso.curso.nombre} - {curso.curso.seccion} -{" "}
                  {curso.curso.ciclo}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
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
                    <strong>Estado:</strong>
                    <span
                      className={`ml-2 inline-block px-3 py-1 rounded-full font-medium text-sm ${estadoColor}`}
                    >
                      {curso.estado === HorarioEstados.EN_CURSO
                        ? "Clase en curso"
                        : curso.estado === HorarioEstados.FINALIZADO
                        ? "Clase finalizada"
                        : "Pendiente"}
                    </span>
                  </p>
                </div>

                {cursoMarcado && (
                  <div className="text-sm text-gray-600 mt-3 space-y-1">
                    {cursoMarcado.horaInicio && (
                      <p>
                        🕒 <strong>Inicio registrado:</strong>{" "}
                        {cursoMarcado.horaInicio}
                      </p>
                    )}
                    {cursoMarcado.horaFin && (
                      <p>
                        ✅ <strong>Fin registrado:</strong>{" "}
                        {cursoMarcado.horaFin}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:items-end space-y-3">
                <div className="flex gap-3 flex-wrap sm:flex-nowrap">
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
                    disabled={
                      !puedeIniciar ||
                      esCursoMarcado(curso.id_horario.toString()) ||
                      marcacionLoading
                    }
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition text-white ${
                      puedeIniciar &&
                      !esCursoMarcado(curso.id_horario.toString())
                        ? "bg-yellow-500 hover:bg-yellow-600"
                        : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    <Clock size={18} /> Iniciar Clase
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
                    disabled={
                      !puedeFinalizar ||
                      !esCursoMarcado(curso.id_horario.toString()) ||
                      marcacionLoading
                    }
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition text-white ${
                      puedeFinalizar &&
                      esCursoMarcado(curso.id_horario.toString()) &&
                      cursoMarcado.estado === HorarioEstados.EN_CURSO
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    <CheckCircle size={18} /> Finalizar Clase
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 mt-2">
                  <button
                    onClick={() =>
                      handleNavigattionHistorial(
                        curso.curso.id_curso.toString()
                      )
                    }
                    className="px-4 py-2 rounded-lg font-semibold bg-green-600 hover:bg-green-700 text-white transition"
                  >
                    📘 Historial
                  </button>
                  <button
                    onClick={() =>
                      handleNavigattionNotas(curso.id_horario.toString())
                    }
                    className="px-4 py-2 rounded-lg font-semibold bg-yellow-600 hover:bg-yellow-700 text-white transition"
                  >
                    📊 Notas Finales
                  </button>
                  <button
                    onClick={() =>
                      handleNavigattionAsistencia(curso.id_horario.toString())
                    }
                    className="px-4 py-2 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                  >
                    📋 Asistencia
                  </button>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
