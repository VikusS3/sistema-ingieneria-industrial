import React, { useState } from "react";

interface OpcionesInputProps {
  opciones: (string | null)[];
  setOpciones: React.Dispatch<React.SetStateAction<(string | null)[]>>;
}

const OpcionesInput: React.FC<OpcionesInputProps> = ({
  opciones,
  setOpciones,
}) => {
  const [opcion, setOpcion] = useState("");

  const agregarOpcion = () => {
    if (opcion.trim() && !opciones.includes(opcion)) {
      setOpciones([...opciones, opcion.trim()]);
      setOpcion("");
    }
  };

  const eliminarOpcion = (opcionAEliminar: string) => {
    setOpciones(opciones.filter((op) => op !== opcionAEliminar));
  };

  return (
    <div className="flex flex-col gap-6 ">
      {/* Input para añadir opciones */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={opcion}
          onChange={(e) => setOpcion(e.target.value)}
          placeholder="Escribe una nueva opción"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={agregarOpcion}
          className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all"
        >
          Añadir
        </button>
      </div>

      {/* Opciones mostradas */}
      <div className="flex flex-wrap gap-3">
        {opciones.map((op, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-blue-100 text-blue-800 p-2 rounded-lg shadow-sm"
          >
            <span className="font-medium">{op}</span>
            <button
              type="button"
              onClick={() => op !== null && eliminarOpcion(op)}
              className="flex items-center justify-center w-6 h-6 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OpcionesInput;
