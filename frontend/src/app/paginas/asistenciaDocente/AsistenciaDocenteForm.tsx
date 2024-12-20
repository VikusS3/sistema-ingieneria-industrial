"use client";
import { useAsistenciaDocenteForm } from "@/src/app/hooks/AsistenciaDocente/useAsistenciaDocenteForm";

interface AsistenciaDocenteFormProps {
  registroId?: number;
  selectedSemana?: number | null;
  onJustificacionChange?: () => void;
  onSubmitSuccess?: () => void;
}

export const AsistenciaDocenteForm: React.FC<AsistenciaDocenteFormProps> = ({
  registroId,
  selectedSemana,
  onJustificacionChange,
  onSubmitSuccess,
}) => {
  const {
    fecha,
    fechaMarcacion,
    horaEntrada,
    horaSalida,
    docente,
    curso,
    semestre,
    justificacion,
    setJustificacion,
    loading,
    handleSubmit,
  } = useAsistenciaDocenteForm(
    registroId,
    selectedSemana, // Asegúrate de pasar este valor
    onJustificacionChange,
    onSubmitSuccess
  );

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="fecha">Fecha de Marcación</label>
          <input
            type="text"
            id="fecha"
            disabled
            value={fecha}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="semana">Inicio de Semana</label>
          <input
            type="text"
            id="fechaMarcacion"
            value={fechaMarcacion}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="horaEntrada">Hora de Entrada</label>
          <input
            type="text"
            id="horaEntrada"
            value={horaEntrada}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="horaSalida">Hora de Salida</label>
          <input
            type="text"
            id="horaSalida"
            value={horaSalida}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="docente">Docente</label>
          <input
            type="text"
            id="docente"
            value={docente}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="curso">Curso</label>
          <input
            type="text"
            id="curso"
            value={curso}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="semestre">Semestre</label>
          <input
            type="text"
            id="semestre"
            value={semestre}
            disabled
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="justificacion">Justificación</label>
          <textarea
            id="justificacion"
            value={justificacion}
            onChange={(e) => setJustificacion(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-200"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </div>
  );
};
