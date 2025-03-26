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
    }, 800); // Solo actualiza después de 800ms sin escribir

    return () => clearTimeout(timeout); // Limpia el timeout anterior
  }, [observaciones]);

  // Solo ejecuta editClase cuando el valor final ha cambiado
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
    <tr className="border-b text-center">
      <td className="p-2">{numeroClase}</td>
      <td>
        <input
          type="checkbox"
          checked={clase.asistencia}
          onChange={(e) =>
            editClase(seguimiento.id_seguimiento, numeroClase, {
              asistencia: e.target.checked,
            })
          }
        />
      </td>
      <td>
        <input
          type="checkbox"
          checked={clase.material_subido}
          onChange={(e) =>
            editClase(seguimiento.id_seguimiento, numeroClase, {
              material_subido: e.target.checked,
            })
          }
        />
      </td>
      <td>
        <input
          type="checkbox"
          checked={clase.clase_grabada}
          onChange={(e) =>
            editClase(seguimiento.id_seguimiento, numeroClase, {
              clase_grabada: e.target.checked,
            })
          }
        />
      </td>
      <td>
        <input
          type="text"
          className="border p-1 rounded-md w-full"
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
        />
      </td>
    </tr>
  );
};

export default SeguimientoDocenteClase;
