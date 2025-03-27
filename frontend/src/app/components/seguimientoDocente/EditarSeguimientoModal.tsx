import { useState } from "react";
import { EditSeguimientoModalProps } from "../../types/SeguimientoDocenteType";

const EditSeguimientoModal = ({
  seguimiento,
  onClose,
  onSave,
}: EditSeguimientoModalProps) => {
  const [nuevoDocente, setNuevoDocente] = useState(seguimiento.docente.nombre);
  const [nuevoCurso, setNuevoCurso] = useState(seguimiento.curso.nombre);

  const handleSave = async () => {
    await onSave(seguimiento.id_seguimiento, {
      docente: { nombre: nuevoDocente }, // Ahora TypeScript no se quejará
      curso: { nombre: nuevoCurso },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">✏️ Editar Seguimiento</h2>

        <label className="block mb-2">
          Docente:
          <input
            type="text"
            value={nuevoDocente}
            onChange={(e) => setNuevoDocente(e.target.value)}
            className="w-full border p-2 rounded-md"
          />
        </label>

        <label className="block mb-4">
          Curso:
          <input
            type="text"
            value={nuevoCurso}
            onChange={(e) => setNuevoCurso(e.target.value)}
            className="w-full border p-2 rounded-md"
          />
        </label>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-md"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-500 text-white rounded-md"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditSeguimientoModal;
