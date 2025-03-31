import { PreguntaListProps } from "../../types/Pregunta";

export default function PreguntaListComponent({
  formularioId,
  preguntas,
  error,
  onPreguntaChange,
  handleDeletePregunta,
}: PreguntaListProps) {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">
        Preguntas del Formulario #{formularioId}
      </h1>

      <details className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-700">
        <summary className="text-xl font-semibold mb-2 cursor-pointer">
          Guía para el orden de las preguntas:
        </summary>
        <ul className="list-disc list-inside mt-2">
          <li>
            Pregunta para poner al docente es el orden <strong>3</strong>
          </li>
          <li>
            Preguntas para evaluar al docente <strong>4-12</strong> (orden 4-12)
          </li>
          <li>
            Preguntas para evaluar la materia <strong>13-17</strong> (orden
            13-17)
          </li>
          <li>
            Preguntas para evaluar la unidad de postgrado <strong>18-28</strong>{" "}
            (orden 18-28)
          </li>
          <li>
            Pregunta para las opiniones finales <strong>29</strong> (orden 29)
          </li>
        </ul>
      </details>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <ul className="space-y-6 overflow-y-auto max-h-96">
        {preguntas.map((pregunta) => {
          return (
            <li
              key={pregunta.id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-lg shadow-sm"
            >
              <div className="flex-1 mb-4 sm:mb-0">
                <p className="text-lg font-semibold text-gray-800">
                  {pregunta.pregunta}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-medium">Tipo de pregunta: </span>
                  {pregunta.tipo_pregunta.replace("_", " ")}
                </p>

                {/* Mostrar opciones de manera más estilizada */}
                <div className="mt-2">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Opciones: </span>
                    {pregunta.opciones.length > 0 ? (
                      pregunta.opciones.map(
                        (opcion: string | null, index: number) => (
                          <span key={index} className="block">
                            {opcion ?? "N/A"}
                          </span>
                        )
                      )
                    ) : (
                      <span className="block text-gray-500">Sin opciones</span>
                    )}
                  </p>
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-medium">Orden: </span>
                  {pregunta.orden}
                </p>
              </div>

              <div className="space-x-2 flex sm:flex-col sm:space-x-0 sm:space-y-2 sm:ml-6">
                <button
                  onClick={() => onPreguntaChange(pregunta.id)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-200"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDeletePregunta(pregunta.id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-200"
                >
                  Eliminar
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {preguntas.length === 0 && (
        <p className="text-gray-500 mt-6">
          No hay preguntas disponibles en este formulario.
        </p>
      )}
    </div>
  );
}
