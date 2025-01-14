"use client";

import { useSearchParams } from "next/navigation";
import { useRespuestas } from "@/src/app/hooks/Respuestas/useRespuestas";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loading } from "@/src/app/components/Loading";
import Swal from "sweetalert2";
const Page = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const formularioIdParam = searchParams.get("id");
  const formularioId = formularioIdParam
    ? parseInt(formularioIdParam, 10)
    : null;
  const { formulario, handleChange, handleSubmit, loading } = useRespuestas(
    formularioId ?? 0
  );

  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  if (loading) return <Loading message="Cargando formulario..." />;
  if (!formulario) return <p>Error al cargar el formulario.</p>;
  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center py-12 px-6">
      <form
        className="w-full max-w-2xl p-8 bg-white shadow-lg rounded-lg"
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
            Nombre:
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

        {/* Preguntas */}
        {formulario.preguntas
          .sort((a, b) => a.orden - b.orden)
          .map((pregunta) => (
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
                pregunta.opciones.map((opcion, index) => (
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
                ))
              )}
            </div>
          ))}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition duration-300"
          onClick={(e) => {
            e.preventDefault();
            Swal.fire({
              title: "¿Estás seguro?",
              text: "¿Deseas enviar tus respuestas?",
              icon: "warning",
              showCancelButton: true,
              confirmButtonColor: "#3085d6",
              cancelButtonColor: "#d33",
              confirmButtonText: "Sí, enviar",
              cancelButtonText: "Cancelar",
            }).then((result) => {
              if (result.isConfirmed) {
                handleSubmit(nombre, correo);
                setNombre("");
                setCorreo("");
                router.push(
                  "/paginas/visual/encuestas/formulario/respuesta-enviada"
                );
              }
            });
          }}
        >
          Enviar Respuestas
        </button>
      </form>
    </div>
  );
};
export default Page;
