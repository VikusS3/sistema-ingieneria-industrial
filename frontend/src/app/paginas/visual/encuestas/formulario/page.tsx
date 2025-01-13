"use client";
import { useSearchParams } from "next/navigation";
import { useRespuestas } from "@/src/app/hooks/Respuestas/useRespuestas";
import FormularioEncuesta from "@/src/app/components/formularios/FormularioEncuesta";

const Page = () => {
  const searchParams = useSearchParams();
  const formularioIdParam = searchParams.get("id");
  const formularioId = formularioIdParam
    ? parseInt(formularioIdParam, 10)
    : null;
  const { formulario, handleChange, handleSubmit, loading } = useRespuestas(
    formularioId ?? 0
  );

  if (loading) return <p>Cargando formulario...</p>;
  if (!formulario) return <p>Error al cargar el formulario.</p>;

  return (
    <div>
      <FormularioEncuesta
        formulario={formulario}
        onSubmit={handleSubmit}
        handleChange={handleChange}
      />
    </div>
  );
};
export default Page;
