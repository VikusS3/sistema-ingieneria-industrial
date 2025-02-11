"use client";
import FormularioListComponent from "@/src/app/components/formularios/FormularioListComponent";
import { useFormulariosVisual } from "@/src/app/hooks/Formularios/useFormularioVisual";

export default function Page() {
  const { formularios, loading } = useFormulariosVisual();
  return (
    <div
      className="min-h-screen  p-6"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Encuesta
      </h1>
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
          <p className="ml-4 text-white text-lg">Cargando...</p>
        </div>
      )}
      {!loading &&
        (formularios.length === 0 ? (
          <p className="text-center text-gray-600 text-xl font-bold">
            No hay encuestas disponibles.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {formularios.map((formulario) => (
              <FormularioListComponent
                key={formulario.id}
                formulario={formulario}
              />
            ))}
          </div>
        ))}
    </div>
  );
}
