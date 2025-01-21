/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useSearchParams } from "next/navigation";
import { useRespuestas } from "@/src/app/hooks/Respuestas/useRespuestas";
import { Loading } from "@/src/app/components/Loading";

const Page = () => {
  const searchParams = useSearchParams();
  const formularioIdParam = searchParams.get("id");
  const formularioId = formularioIdParam
    ? parseInt(formularioIdParam, 10)
    : null;
  const {
    formulario, // Obtenemos el formulario y las preguntas (formulario.preguntas)
    handleChange,
    handleSubmit,
    loading,
    setNombre,
    setCorreo,
    nombre,
    correo,
    handleButtonClick,
    respuestas, // Suponiendo que 'respuestas' contiene las respuestas anteriores
  } = useRespuestas(formularioId ?? 0);

  if (loading) return <Loading message="Cargando formulario..." />;
  if (!formulario) return <p>Error al cargar el formulario.</p>;

  // Verifica si la respuesta anterior es válida para la condición
  const verificarCondiciones = (pregunta: any) => {
    if (
      !pregunta.condiciones_visibilidad ||
      pregunta.condiciones_visibilidad.length === 0
    ) {
      return true; // Si no tiene condiciones, mostrar la pregunta
    }

    // Buscar la respuesta de la pregunta padre
    const preguntaPadre = formulario.preguntas.find(
      (p) => p.id === pregunta.pregunta_padre_id
    );

    // Si no hay respuesta previa, no mostrar la pregunta
    if (!preguntaPadre) return false;

    const respuestaPadre = respuestas[preguntaPadre.id]; // Asumiendo que `respuestas` contiene las respuestas anteriores

    // Si la respuesta de la pregunta padre está en las condiciones de visibilidad
    return pregunta.condiciones_visibilidad.includes(respuestaPadre);
  };

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center py-12 px-6">
      <form
        className="w-full max-w-3xl p-8 bg-white shadow-lg rounded-lg"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(nombre, correo);
          setNombre("");
          setCorreo("");
        }}
      >
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          {formulario.nombre}
        </h1>

        {/* Información del encuestado */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium">
            Nombre Completo:
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="mt-2 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Escribe tu nombre"
            />
          </label>
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-medium">
            Correo:
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="mt-2 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Escribe tu correo electrónico"
            />
          </label>
        </div>

        {/* Guía para las respuestas con rango */}
        <div className="mb-8">
          <p className="text-gray-700 font-medium mb-2">
            Guía para las respuestas:
          </p>
          <div className="flex justify-between text-sm text-gray-500">
            <span>1 - Totalmente en desacuerdo</span>
            <span>2 - En desacuerdo</span>
            <span>3 - Neutral</span>
            <span>4 - De acuerdo</span>
            <span>5 - Totalmente de acuerdo</span>
          </div>
          <div className="mt-2 h-2 bg-gray-200 rounded-lg relative">
            <div
              className="absolute top-0 left-0 h-2 w-1/5 bg-indigo-500 rounded-lg"
              style={{ width: "20%" }} // Puedes animarlo si deseas
            />
          </div>
        </div>

        {/* Preguntas dinámicas */}
        {formulario.preguntas
          .sort((a, b) => a.orden - b.orden)
          .map((pregunta) => {
            // Verificar condiciones de visibilidad
            if (!verificarCondiciones(pregunta)) return null; // No mostrar la pregunta si no cumple la condición

            return (
              <div key={pregunta.id} className="mb-6">
                <p className="text-gray-800 font-medium mb-3">
                  {pregunta.pregunta}
                </p>
                {pregunta.tipo_pregunta === "texto" ? (
                  <input
                    type="text"
                    onChange={(e) => handleChange(pregunta.id, e.target.value)}
                    required
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Tu respuesta"
                  />
                ) : (
                  <div className="space-y-2">
                    {pregunta.opciones.map((opcion, index) => (
                      <label
                        key={index}
                        className="flex items-center mb-2 text-gray-700"
                      >
                        <input
                          type="radio"
                          name={`pregunta-${pregunta.id}`}
                          value={opcion ?? ""}
                          onChange={(e) =>
                            handleChange(pregunta.id, e.target.value)
                          }
                          className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-full"
                        />
                        <span className="ml-3">{opcion}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition duration-300"
          onClick={handleButtonClick}
        >
          Enviar Respuestas
        </button>
      </form>
    </div>
  );
};

export default Page;
