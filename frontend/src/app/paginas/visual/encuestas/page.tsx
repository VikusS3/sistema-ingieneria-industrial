"use client";
import { useFormulariosVisual } from "@/src/app/hooks/Formularios/useFormularioVisual";
import { Formulario } from "@/src/app/types";
import { useRouter } from "next/navigation";

export default function Page() {
  const { formularios, loading } = useFormulariosVisual();
  const router = useRouter();
  return (
    <div>
      <h1>Encuestas</h1>
      {loading && <p>Cargando...</p>}
      {!loading &&
        formularios.map((formulario: Formulario) => (
          <div key={formulario.id}>
            <h2>{formulario.nombre}</h2>
            <p>{formulario.descripcion}</p>

            <button
              onClick={() =>
                router.push(
                  `/paginas/visual/encuestas/formulario/?id=${formulario.id}`
                )
              }
            >
              Responder
            </button>
          </div>
        ))}
    </div>
  );
}
