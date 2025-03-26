import { SeguimientoDocente } from "@/src/app/types/SeguimientoDocenteType";
import { useEffect, useState } from "react";

interface Props {
  seguimiento: SeguimientoDocente;
  numeroClase: number;
  editClase: (
    id: number,
    numero_clase: number,
    data: Partial<{
      asistencia: boolean;
      material_subido: boolean;
      clase_grabada: boolean;
      observaciones: string;
    }>
  ) => Promise<void>;
}

const SeguimientoDocenteClase = ({
  seguimiento,
  numeroClase,
  editClase,
}: Props) => {
  const clase = seguimiento.clases[numeroClase];
  const [observaciones, setObservaciones] = useState(clase.observaciones);
  const [debouncedValue, setDebouncedValue] = useState(clase.observaciones);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(observaciones);
    }, 800); // Actualiza después de 800ms sin escribir

    return () => clearTimeout(timeout);
  }, [observaciones]);

  useEffect(() => {
    if (debouncedValue !== clase.observaciones) {
      editClase(seguimiento.id_seguimiento, numeroClase, {
        observaciones: debouncedValue,
      });
    }
  }, [
    debouncedValue,
    editClase,
    seguimiento.id_seguimiento,
    numeroClase,
    clase.observaciones,
  ]);

  return (
    <tr className="border-b text-center hover:bg-gray-50 transition">
      <td className="p-3 font-medium text-gray-800">{numeroClase}</td>

      {/* Checkboxes estilizados */}
      {["asistencia", "material_subido", "clase_grabada"].map((campo) => (
        <td key={campo} className="p-3">
          <input
            type="checkbox"
            checked={
              clase[campo as "asistencia" | "material_subido" | "clase_grabada"]
            }
            onChange={(e) =>
              editClase(seguimiento.id_seguimiento, numeroClase, {
                [campo]: e.target.checked,
              })
            }
            className="w-5 h-5 accent-blue-500 cursor-pointer transition-all duration-200"
          />
        </td>
      ))}

      {/* Campo de observaciones */}
      <td className="p-3">
        <input
          type="text"
          className="border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
        />
      </td>
    </tr>
  );
};

export default SeguimientoDocenteClase;
