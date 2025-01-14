"use client";
import FormularioListComponent from "@/src/app/components/formularios/FormularioListComponent";
import { Loading } from "@/src/app/components/Loading";
import { useFormulariosVisual } from "@/src/app/hooks/Formularios/useFormularioVisual";

export default function Page() {
  const { formularios, loading } = useFormulariosVisual();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Encuesta
      </h1>
      {loading && <Loading size="lg" message="Cargando encuestas..." />}
      {!loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {formularios.map((formulario) => (
            <FormularioListComponent
              key={formulario.id}
              formulario={formulario}
            />
          ))}
        </div>
      )}
    </div>
  );
}
