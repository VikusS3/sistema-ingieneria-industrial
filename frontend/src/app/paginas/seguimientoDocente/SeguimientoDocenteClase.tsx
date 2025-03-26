import { SeguimientoDocente } from "@/src/app/types/SeguimientoDocenteType";
import { useState } from "react";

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
      observaciones: string | undefined;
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
  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(
    null
  );
  const handleUpdate = async (
    campo: keyof typeof clase,
    valor: boolean | string
  ) => {
    if (campo === "observaciones") {
      setObservaciones(valor as string);

      // Limpiar el timeout anterior
      if (debounceTimeout) clearTimeout(debounceTimeout);

      // Crear un nuevo timeout
      const timeout = setTimeout(() => {
        editClase(seguimiento.id_seguimiento, numeroClase, {
          observaciones: valor as string,
        });
      }, 800); // Espera 800ms antes de hacer la petición

      setDebounceTimeout(timeout);
    } else {
      await editClase(seguimiento.id_seguimiento, numeroClase, {
        [campo]: valor,
      });
    }
  };

  return (
    <div className="border p-2 rounded-md shadow-md">
      <h4 className="font-semibold">Clase {numeroClase}</h4>
      <div className="flex flex-col gap-2">
        <label>
          <input
            type="checkbox"
            checked={clase.asistencia}
            onChange={(e) => handleUpdate("asistencia", e.target.checked)}
          />
          Asistencia
        </label>
        <label>
          <input
            type="checkbox"
            checked={clase.material_subido}
            onChange={(e) => handleUpdate("material_subido", e.target.checked)}
          />
          Material Subido
        </label>
        <label>
          <input
            type="checkbox"
            checked={clase.clase_grabada}
            onChange={(e) => handleUpdate("clase_grabada", e.target.checked)}
          />
          Clase Grabada
        </label>
        <input
          type="text"
          placeholder="Observaciones"
          value={observaciones}
          onChange={(e) => handleUpdate("observaciones", e.target.value)}
          className="border p-1 rounded-md w-full"
        />
      </div>
    </div>
  );
};

export default SeguimientoDocenteClase;
