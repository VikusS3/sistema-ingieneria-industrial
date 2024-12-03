import { useHorarioVisual } from "@/app/hooks/Horario/useHorarioVisual";
import { CursoHorario } from "@/app/types";

export default function Perfil({
  docente,
  cursos,
  loading,
}: {
  docente: string | null;
  cursos: CursoHorario[];
  loading: boolean;
}) {
  const { currentTime } = useHorarioVisual(false);
  return (
    <div className="container mx-auto p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
        {currentTime}
      </h2>

      {loading ? (
        <div className="flex justify-center items-center">
          <div
            className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full"
            role="status"
          >
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Mostrar nombre del docente */}
          {/* <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800">Docente:</h2>
            <p className="text-lg text-gray-700">{docente}</p>
          </div> */}

          {/* Mostrar lista de cursos */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Cursos:
            </h2>
            {cursos.length > 0 ? (
              <ul className="space-y-6">
                {cursos.map((curso, index) => (
                  <li
                    key={index}
                    className="p-6 border rounded-lg shadow-md bg-white hover:bg-gray-50 transition duration-300"
                  >
                    <h3 className="text-xl font-semibold text-blue-600">
                      {curso.curso}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      <strong>Día:</strong> {curso.dia}
                    </p>
                    <p className="text-gray-600">
                      <strong>Hora de inicio:</strong> {curso.hora_inicio}
                    </p>
                    <p className="text-gray-600">
                      <strong>Hora de fin:</strong> {curso.hora_fin}
                    </p>
                    <p className="text-gray-600">
                      <strong>Modalidad:</strong> {curso.modalidad}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-700">
                No se encontraron cursos para este docente
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
