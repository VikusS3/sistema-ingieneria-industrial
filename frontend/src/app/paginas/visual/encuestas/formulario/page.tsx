"use client";

import { useSearchParams } from "next/navigation";
import { useRespuestas } from "@/src/app/hooks/Respuestas/useRespuestas";
import { useState } from "react";

const Page = () => {
  const searchParams = useSearchParams();
  const formularioIdParam = searchParams.get("id");
  const formularioId = formularioIdParam
    ? parseInt(formularioIdParam, 10)
    : null;
  const { formulario, handleChange, handleSubmit, loading } = useRespuestas(
    formularioId ?? 0
  );

  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  if (loading) return <p>Cargando formulario...</p>;
  if (!formulario) return <p>Error al cargar el formulario.</p>;
  return (
    <form
      className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-md"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(nombre, correo);
      }}
    >
      <h1 className="text-2xl font-bold mb-4">{formulario.nombre}</h1>

      {/* Capturar información del encuestado */}
      <div className="mb-4">
        <label className="block text-gray-700">
          Nombre:
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </label>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">
          Correo:
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </label>
      </div>

      {/* Renderizar las preguntas */}
      {formulario.preguntas.map((pregunta) => (
        <div key={pregunta.id} className="mb-4">
          <p className="text-gray-700 mb-2">{pregunta.pregunta}</p>
          {pregunta.tipo_pregunta === "texto" ? (
            <input
              type="text"
              onChange={(e) => handleChange(pregunta.id, e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          ) : (
            pregunta.opciones.map((opcion, index) => (
              <label key={index} className="block text-gray-700">
                <input
                  type="radio"
                  name={`pregunta-${pregunta.id}`}
                  value={opcion ?? ""}
                  onChange={(e) => handleChange(pregunta.id, e.target.value)}
                  className="mr-2"
                />
                {opcion}
              </label>
            ))
          )}
        </div>
      ))}

      <button
        type="submit"
        className="w-full bg-indigo-500 text-white py-2 px-4 rounded-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
      >
        Enviar Respuestas
      </button>
    </form>
  );
};
export default Page;
