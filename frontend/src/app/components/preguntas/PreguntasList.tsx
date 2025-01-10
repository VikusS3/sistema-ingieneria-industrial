import { PreguntaListProps } from "../../types";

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
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <ul className="space-y-6">
        {preguntas.map((pregunta) => {
          // Verificar si las opciones están en formato string y parsearlas
          let opciones = [];
          if (pregunta.opciones) {
            try {
              opciones = JSON.parse(pregunta.opciones); // Convertir la cadena JSON a un array
            } catch (error) {
              console.error("Error al parsear las opciones:", error);
            }
          }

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
                    {opciones.length > 0
                      ? opciones.join(", ")
                      : "No disponibles"}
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
