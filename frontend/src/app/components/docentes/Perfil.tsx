"use client";
import { useEffect } from "react";
import { CursoHorario } from "@/src/app/types/Curso";
import { useCurrentTime } from "@/src/app/lib/currentTime";
import { useMarcacion } from "@/src/app/hooks/Marcacion/useMarcacion";
//import { useNavigateTo } from "../../utils/navigationUtils";
import { ListaPerfil } from "./ListaPerfil";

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
  //const { navigateTo } = useNavigateTo();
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

  // const handleNavigattionHistorial = (id_curso: string) => {
  //   navigateTo(`/paginas/dashboard/docente/historial/?id=${id_curso}`);
  // };

  // const handleNavigattionNotas = (id_horario: string) => {
  //   navigateTo(`/paginas/dashboard/docente/notas/?id_horario=${id_horario}`);
  // };

  // const handleNavigattionAsistencia = (id_horario: string) => {
  //   navigateTo(
  //     `/paginas/dashboard/docente/asistencia/?id_horario=${id_horario}`
  //   );
  // };

  return (
    <div className="max-w-6xl mx-auto p-8 sm:p-12 bg-white rounded-3xl shadow-2xl space-y-10">
      <h2 className="text-5xl font-extrabold text-center text-indigo-700">
        {currentTime ?? "Cargando..."}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full" />
        </div>
      ) : (
        <>
          <div className="text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800">
              Bienvenido, <span className="text-indigo-600">{docente}</span>
            </h3>
            <button
              onClick={() => refetchCursos()}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-full shadow transition"
            >
              🔄 Actualizar Lista
            </button>
          </div>

          {cursos.length > 0 ? (
            <ListaPerfil
              cursosOrdenados={cursosOrdenados}
              cursosMarcados={cursosMarcados}
              esCursoMarcado={esCursoMarcado}
              confirmarMarcacion={confirmarMarcacion}
              marcacionLoading={marcacionLoading}
              habilitarFin={habilitarFin}
              esDiaCorrecto={esDiaCorrecto}
              habilitarInicio={habilitarInicio}
            />
          ) : (
            // <ul className="space-y-8">
            //   {cursosOrdenados.map((curso, index) => {
            //     const puedeIniciar =
            //       esDiaCorrecto(curso.dia) &&
            //       habilitarInicio(curso.hora_inicio);
            //     const puedeFinalizar =
            //       esDiaCorrecto(curso.dia) && habilitarFin(curso.hora_fin);

            //     const estadoColor =
            //       curso.estado === HorarioEstados.EN_CURSO
            //         ? "bg-yellow-100 text-yellow-800"
            //         : curso.estado === HorarioEstados.FINALIZADO
            //         ? "bg-green-100 text-green-800"
            //         : "bg-gray-100 text-gray-600";

            //     const cursoMarcado =
            //       cursosMarcados[curso.id_horario.toString()];

            //     return (
            //       <li
            //         key={index}
            //         className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition"
            //       >
            //         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-8">
            //           <div className="flex-1 space-y-3">
            //             <h4 className="text-2xl font-bold text-indigo-700 text-center sm:text-left">
            //               {curso.curso.nombre}
            //             </h4>

            //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
            //               <p>
            //                 <strong>Día:</strong> {curso.dia}
            //               </p>
            //               <p>
            //                 <strong>Modalidad:</strong> {curso.modalidad}
            //               </p>
            //               <p>
            //                 <strong>Semestre:</strong> {curso.semestre}
            //               </p>
            //               <p>
            //                 <strong>Aula:</strong> {curso.aula}
            //               </p>
            //               <p>
            //                 <strong>Horario:</strong> {curso.hora_inicio} -{" "}
            //                 {curso.hora_fin}
            //               </p>
            //               <p>
            //                 <strong>Estado:</strong>
            //                 <span
            //                   className={`ml-2 inline-block px-3 py-1 rounded-full font-medium text-sm ${estadoColor}`}
            //                 >
            //                   {curso.estado === HorarioEstados.EN_CURSO
            //                     ? "Clase en curso"
            //                     : curso.estado === HorarioEstados.FINALIZADO
            //                     ? "Clase finalizada"
            //                     : "Pendiente"}
            //                 </span>
            //               </p>
            //             </div>

            //             {cursoMarcado && (
            //               <div className="text-sm text-gray-600 mt-3 space-y-1">
            //                 {cursoMarcado.horaInicio && (
            //                   <p>
            //                     🕒 <strong>Inicio registrado:</strong>{" "}
            //                     {cursoMarcado.horaInicio}
            //                   </p>
            //                 )}
            //                 {cursoMarcado.horaFin && (
            //                   <p>
            //                     ✅ <strong>Fin registrado:</strong>{" "}
            //                     {cursoMarcado.horaFin}
            //                   </p>
            //                 )}
            //               </div>
            //             )}
            //           </div>

            //           <div className="flex flex-col sm:items-end space-y-3">
            //             <div className="flex gap-3 flex-wrap sm:flex-nowrap">
            //               <button
            //                 onClick={() =>
            //                   confirmarMarcacion(
            //                     curso.id_horario.toString(),
            //                     HorarioEstados.EN_CURSO,
            //                     new Date().toLocaleTimeString("es-PE", {
            //                       hour: "2-digit",
            //                       minute: "2-digit",
            //                       second: "2-digit",
            //                     })
            //                   )
            //                 }
            //                 disabled={
            //                   !puedeIniciar ||
            //                   esCursoMarcado(curso.id_horario.toString()) ||
            //                   marcacionLoading
            //                 }
            //                 className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition text-white ${
            //                   puedeIniciar &&
            //                   !esCursoMarcado(curso.id_horario.toString())
            //                     ? "bg-yellow-500 hover:bg-yellow-600"
            //                     : "bg-gray-300 text-gray-600 cursor-not-allowed"
            //                 }`}
            //               >
            //                 <Clock size={18} /> Iniciar Clase
            //               </button>

            //               <button
            //                 onClick={() =>
            //                   confirmarMarcacion(
            //                     curso.id_horario.toString(),
            //                     HorarioEstados.FINALIZADO,
            //                     new Date().toLocaleTimeString("es-PE", {
            //                       hour: "2-digit",
            //                       minute: "2-digit",
            //                       second: "2-digit",
            //                     })
            //                   )
            //                 }
            //                 disabled={
            //                   !puedeFinalizar ||
            //                   !esCursoMarcado(curso.id_horario.toString()) ||
            //                   marcacionLoading
            //                 }
            //                 className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition text-white ${
            //                   puedeFinalizar &&
            //                   esCursoMarcado(curso.id_horario.toString()) &&
            //                   cursoMarcado.estado === HorarioEstados.EN_CURSO
            //                     ? "bg-green-600 hover:bg-green-700"
            //                     : "bg-gray-300 text-gray-600 cursor-not-allowed"
            //                 }`}
            //               >
            //                 <CheckCircle size={18} /> Finalizar Clase
            //               </button>
            //             </div>

            //             <div className="flex flex-wrap gap-3 mt-2">
            //               <button
            //                 onClick={() =>
            //                   handleNavigattionHistorial(
            //                     curso.curso.id_curso.toString()
            //                   )
            //                 }
            //                 className="px-4 py-2 rounded-lg font-semibold bg-green-600 hover:bg-green-700 text-white transition"
            //               >
            //                 📘 Historial
            //               </button>
            //               <button
            //                 onClick={() =>
            //                   handleNavigattionNotas(
            //                     curso.id_horario.toString()
            //                   )
            //                 }
            //                 className="px-4 py-2 rounded-lg font-semibold bg-yellow-600 hover:bg-yellow-700 text-white transition"
            //               >
            //                 📊 Notas Finales
            //               </button>
            //               <button
            //                 onClick={() =>
            //                   handleNavigattionAsistencia(
            //                     curso.id_horario.toString()
            //                   )
            //                 }
            //                 className="px-4 py-2 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
            //               >
            //                 📋 Asistencia
            //               </button>
            //             </div>
            //           </div>
            //         </div>
            //       </li>
            //     );
            //   })}
            // </ul>
            <p className="text-center text-gray-700 text-lg mt-6">
              No tienes cursos programados por el momento.
            </p>
          )}
        </>
      )}
    </div>
  );
}
