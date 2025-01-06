"use client";
import { useEventosForm } from "@/src/app/hooks/Eventos/useEventosForm";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { EVENTOS } from "@/src/app/constants/eventos";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "../../../lib/daysConfig";
interface EventoFormProps {
  eventoId?: number; // Para distinguir entre crear y editar
  onEventoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el evento
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el evento
}

export const EventoForm = ({
  eventoId,
  onEventoChange,
  onSubmitSuccess,
}: EventoFormProps) => {
  const {
    nombre,
    tipo,
    dia,
    hora,
    lugar,
    ponentes,
    detalles,
    estado,
    handleCancel,
    handleSubmit,
    setNombre,
    setTipo,
    setDia,
    setHora,
    setLugar,
    setPonentes,
    setDetalles,
    setEstado,
    loading,
  } = useEventosForm(eventoId, onEventoChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tipo">Tipo</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="">Seleccione un tipo</option>
            {Object.entries(EVENTOS).map(([key, value]) => (
              <option key={key} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="dia">Dia</label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label="Dia"
                value={dia ? dayjs(dia) : null}
                onChange={(newValue) =>
                  setDia(newValue ? newValue.format("YYYY-MM-DD") : "")
                }
                disabled={loading}
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>
        <div className="flex flex-col gap-2">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["TimePicker"]}>
              <TimePicker
                label="Hora Inicio"
                value={hora ? dayjs(hora, "HH:mm:ss") : null}
                onChange={(newValue) =>
                  setHora(newValue ? newValue.format("HH:mm:ss") : "")
                }
                disabled={loading}
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="lugar">Lugar</label>
          <input
            type="text"
            id="lugar"
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="ponentes">Ponentes</label>
          <input
            type="text"
            id="ponentes"
            value={ponentes}
            onChange={(e) => setPonentes(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="detalles">Detalles</label>
        <textarea
          id="detalles"
          value={detalles}
          onChange={(e) => setDetalles(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="estado">Estado</label>

        <select
          id="estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Seleccione un estado</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Terminado</option>
        </select>
      </div>

      <div className="flex gap-4">
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white p-2 rounded"
          disabled={loading}
        >
          Limpiar
        </button>
      </div>
    </form>
  );
};
