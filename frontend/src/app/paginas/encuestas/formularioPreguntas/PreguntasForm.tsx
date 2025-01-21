import { TIPO_PREGUNTAS } from "@/src/app/constants/preguntas";
import { usePreguntasForm } from "@/src/app/hooks/Preguntas/usePreguntasForm";
import OpcionesInput from "@/src/app/components/formularios/OpcionesInput";
import { usePreguntas } from "@/src/app/hooks/Preguntas/usePreguntas";
import { useEffect, useState } from "react";
interface PreguntasFormProps {
  formularioId: number;
  preguntaId?: number;
  onPreguntaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export const PreguntasForm: React.FC<PreguntasFormProps> = ({
  formularioId,
  preguntaId,
  onPreguntaChange,
  onSubmitSuccess,
}) => {
  const {
    formId,
    pregunta,
    setPregunta,
    tipo_pregunta,
    setTipoPregunta,
    opciones,
    setOpciones,
    orden,
    setOrden,
    condicionesVisibilidad,
    preguntaPadreId,
    setCondicionesVisibilidad,
    setPreguntaPadreId,
    loading,
    handleSubmit,
    handleCancel,
  } = usePreguntasForm(
    formularioId,
    preguntaId,
    onPreguntaChange,
    onSubmitSuccess
  );
  const { preguntas } = usePreguntas(false, formularioId);
  const [opcionesPreguntaPadre, setOpcionesPreguntaPadre] = useState<string[]>(
    []
  );

  // Actualizar las opciones de la pregunta padre seleccionada
  useEffect(() => {
    if (preguntaPadreId) {
      const preguntaSeleccionada = preguntas.find(
        (p) => p.id === preguntaPadreId
      );
      if (preguntaSeleccionada) {
        setOpcionesPreguntaPadre(
          (preguntaSeleccionada.opciones || []).filter(
            (opcion): opcion is string => opcion !== null
          )
        );
      }
    }
  }, [preguntaPadreId, preguntas]);

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
      <input type="hidden" id="formId" value={formId} />
      <div className="flex flex-col gap-2">
        <label htmlFor="pregunta" className="font-semibold text-gray-700">
          Pregunta
        </label>
        <input
          type="text"
          id="pregunta"
          value={pregunta}
          onChange={(e) => setPregunta(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="tipo_pregunta" className="font-semibold text-gray-700">
          Tipo de Pregunta
        </label>
        <select
          id="tipo_pregunta"
          value={tipo_pregunta}
          onChange={(e) => setTipoPregunta(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        >
          <option value="">Seleccione un tipo de pregunta</option>
          {Object.entries(TIPO_PREGUNTAS).map(([key, value]) => (
            <option key={key} value={key}>
              {value}
            </option>
          ))}
        </select>
      </div>

      {(tipo_pregunta === "seleccion_unica" ||
        tipo_pregunta === "seleccion_multiple" ||
        tipo_pregunta === "escala") && (
        <div className="flex flex-col gap-2">
          <label htmlFor="opciones" className="fo nt-semibold text-gray-700">
            Opciones
          </label>
          <div className="border border-gray-300 rounded-md p-2 max-h-36 overflow-y-auto">
            <OpcionesInput opciones={opciones} setOpciones={setOpciones} />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="orden" className="font-semibold text-gray-700">
          Orden
        </label>
        <input
          type="number"
          id="orden"
          value={orden}
          onChange={(e) => setOrden(Math.max(0, Number(e.target.value)))}
          required
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
          min="1"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="preguntaPadreId"
          className="font-semibold text-gray-700"
        >
          Pregunta Padre
        </label>
        <select
          id="preguntaPadreId"
          value={preguntaPadreId || ""}
          onChange={(e) => setPreguntaPadreId(Number(e.target.value) || null)}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        >
          <option value="">Ninguna</option>
          {preguntas.map((pregunta) => (
            <option key={pregunta.id} value={pregunta.id}>
              {pregunta.pregunta}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="condiciones_visibilidad"
          className="font-semibold text-gray-700"
        >
          Condiciones de Visibilidad
        </label>
        <div className="flex flex-wrap gap-2">
          {opcionesPreguntaPadre.map((opcion, index) => (
            <div
              key={index}
              onClick={() => {
                setCondicionesVisibilidad((prev) =>
                  prev.includes(opcion)
                    ? prev.filter((item) => item !== opcion)
                    : [...prev, opcion]
                );
              }}
              className={`cursor-pointer px-4 py-2 rounded-full border ${
                condicionesVisibilidad.includes(opcion)
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {opcion}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
