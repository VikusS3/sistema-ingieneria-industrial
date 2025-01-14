"use client";
import { Loading } from "@/src/app/components/Loading";
import { useFormulariosVisual } from "@/src/app/hooks/Formularios/useFormularioVisual";
import { Formulario } from "@/src/app/types";
import { useRouter } from "next/navigation";

export default function Page() {
  const { formularios, loading } = useFormulariosVisual();
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Encuesta
      </h1>
      {loading && <Loading size="lg" message="Cargando encuestas..." />}
      {!loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {formularios.map((formulario: Formulario) => (
            <div
              key={formulario.id}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200  col-start-2 "
            >
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                {formulario.nombre}
              </h2>
              <p className="text-gray-600 mb-6">{formulario.descripcion}</p>
              <button
                className={`w-full ${
                  formulario.estado
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                } text-white font-semibold py-2 px-4 rounded transition duration-300`}
                onClick={() =>
                  formulario.estado &&
                  router.push(
                    `/paginas/visual/encuestas/formulario/?id=${formulario.id}`
                  )
                }
                disabled={!formulario.estado}
              >
                Responder
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
