"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  // Solo llama al hook cuando el formularioId sea válido
  const { estadisticas, loading } = useEstadisticaForm(formularioId);

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <h2>Estadísticas del Formulario {formularioId}</h2>
      {/* Mostrar el total de respuestas */}
      <div>
        <h3>
          Total de Respuestas:{" "}
          {estadisticas &&
            estadisticas.total_respuestas.original.total_respuestas}
        </h3>

        {/* Respuestas por tipo */}
        <h3>Respuestas por tipo</h3>
        <ul>
          {estadisticas?.respuestas_por_tipo.original.respuestas_por_tipo &&
            Object.entries(
              estadisticas.respuestas_por_tipo.original.respuestas_por_tipo
            ).map(([tipo, cantidad]) => (
              <li key={tipo}>
                {tipo}: {cantidad}
              </li>
            ))}
        </ul>

        {/* Respuestas por opción */}
        <h3>Respuestas por opción</h3>
        <ul>
          {estadisticas?.respuestas_por_opcion.original.respuestas_por_opcion &&
            Object.entries(
              estadisticas.respuestas_por_opcion.original.respuestas_por_opcion
            ).map(([pregunta, opciones]) => (
              <li key={pregunta}>
                <h4>{pregunta}</h4>
                <ul>
                  {Object.entries(opciones).map(([opcion, cantidad]) => (
                    <li key={opcion}>
                      {opcion}: {cantidad}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
        </ul>

        {/* Respuestas más comunes */}
        <h3>Respuestas más comunes</h3>
        <ul>
          {estadisticas?.respuestas_mas_comunes.original
            .respuestas_mas_comunes &&
            Object.entries(
              estadisticas.respuestas_mas_comunes.original
                .respuestas_mas_comunes
            ).map(([pregunta, respuestas]) => (
              <li key={pregunta}>
                <h4>{pregunta}</h4>
                <ul>
                  {respuestas.map(({ respuesta, total }, index) => (
                    <li key={index}>
                      {respuesta}: {total}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default Page;
