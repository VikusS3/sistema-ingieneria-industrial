"use client";

import { useSemestreForm } from "@/src/app/hooks/Semestre/useSemestreForm";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "../../lib/daysConfig";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

interface SemestreFormProps {
  semestreId?: number;
  onSemestreChange?: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function SemestreForm({
  semestreId,
  onSemestreChange,
  onSubmitSuccess,
}: SemestreFormProps) {
  const {
    nombre,
    setNombre,
    fechaInicio,
    setFechaInicio,
    loading,
    handleCancel,
    fechaFin,
    estado,
    setEstado,
    setFechaFin,
    handleSubmit,
  } = useSemestreForm(semestreId, onSemestreChange, onSubmitSuccess);
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label>
        Nombre Semestre
        <input
          type="text"
          value={nombre}
          disabled={loading}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Fecha de Inicio
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker
              value={fechaInicio ? dayjs(fechaInicio, "YYYY-MM-DD") : null}
              onChange={(newValue) =>
                setFechaInicio(newValue ? newValue.format("YYYY-MM-DD") : "")
              }
              className="w-full p-2 border border-gray-400 rounded"
              disabled={loading}
            />
          </DemoContainer>
        </LocalizationProvider>
      </label>

      <label>
        Fecha de Fin
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker
              className="w-full p-2 border border-gray-400 rounded"
              value={fechaFin ? dayjs(fechaFin, "YYYY-MM-DD") : null}
              onChange={(newValue) =>
                setFechaFin(newValue ? newValue.format("YYYY-MM-DD") : "")
              }
              disabled={loading}
            />
          </DemoContainer>
        </LocalizationProvider>
      </label>

      <label htmlFor="">
        Estado
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
          disabled={loading}
          className="w-full p-2 border border-gray-400 rounded"
        >
          <option value="">Selecciona un estado</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </label>

      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}
