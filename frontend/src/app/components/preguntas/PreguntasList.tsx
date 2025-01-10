import { PreguntaListProps } from "../../types";

export default function PreguntaListComponent({
  formularioId,
  preguntas,
  error,
  onPreguntaChange,
  handleDeletePregunta,
}: PreguntaListProps) {
  return (
    <div className="p-4 bg-white shadow-md rounded-md">
      <h1 className="text-2xl font-bold mb-4">
        Preguntas del Formulario {formularioId}
      </h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <ul className="space-y-4">
        {preguntas.map((pregunta) => (
          <li
            key={pregunta.id}
            className="flex justify-between items-center p-4 bg-gray-100 rounded-md shadow-sm"
          >
            <span className="text-lg">{pregunta.pregunta}</span>
            <div className="space-x-2">
              <button
                onClick={() => onPreguntaChange(pregunta.id)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Editar
              </button>
              <button
                onClick={() => handleDeletePregunta(pregunta.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {preguntas.length === 0 && (
        <p className="text-gray-500 mt-4">No hay preguntas.</p>
      )}
    </div>
  );
}
