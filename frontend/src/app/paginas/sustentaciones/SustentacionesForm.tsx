"use client";
import { useSustentacionesForm } from "@/src/app/hooks/Sustentaciones/useSustentacionesForm";
import Select from "react-select";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";

interface SustentacionesFormProps {
  sustentacionId?: number;
  onSustentacionChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function SustentacionesForm({
  sustentacionId,
  onSustentacionChange,
  onSubmitSuccess,
}: SustentacionesFormProps) {
  const {
    nombre_sustentador,
    grado_sustentar,
    mencion,
    nombre_tesis,
    jurado_examinador_1,
    jurado_examinador_2,
    asesor,
    jurado_presidente,
    dia,
    hora,
    lugar,
    estado,
    docentes,
    loading,
    setNombreSustentador,
    setGradoSustentar,
    setMencion,
    setAsesor,
    setJuradoPresidente,
    setJuradoExaminador1,
    setJuradoExaminador2,
    setNombreTesis,
    setDia,
    setHora,
    setLugar,
    setEstado,
    handleCancel,
    handleSubmit,
  } = useSustentacionesForm(
    sustentacionId,
    onSustentacionChange,
    onSubmitSuccess
  );

  const juradoPresidenteOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  const juradoExaminador1Options = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  const juradoExaminador2Options = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  const asesorOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm block mb-1">Post Graduando</label>
            <input
              type="text"
              value={nombre_sustentador}
              onChange={(e) => setNombreSustentador(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Grado a Sustentar</label>

            <select
              value={grado_sustentar}
              onChange={(e) => setGradoSustentar(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            >
              <option value="">Seleccionar</option>
              <option value="Doctorado">Doctorado</option>
              <option value="Magister">Magister</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Mención</label>
            <select
              value={mencion}
              onChange={(e) => setMencion(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            >
              <option value="">Seleccionar</option>
              <option value="Ingieneria Industrial">
                Ingieneria Industrial
              </option>
              <option value="Direccion de Empresas">
                Direccion de Empresas
              </option>
              <option value="Supply Chain Management">
                Supply Chain Management
              </option>
              <option value="Prevención de Riesgos Laborales y Ambientales">
                Prevención de Riesgos Laborales y Ambientales
              </option>
              <option value="Gerencia de Empresas">Gerencia de Empresas</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Nombre Tesis</label>
            <input
              type="text"
              value={nombre_tesis}
              onChange={(e) => setNombreTesis(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Presidente</label>
            <Select
              options={juradoPresidenteOptions}
              value={juradoPresidenteOptions.find(
                (option) => option.value === jurado_presidente
              )}
              onChange={(selectedOption) =>
                setJuradoPresidente(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar docente..."
              className="basic-single z-20"
              classNamePrefix="select"
              isDisabled={loading}
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Examinador 1</label>
            <Select
              options={juradoExaminador1Options}
              value={juradoExaminador1Options.find(
                (option) => option.value === jurado_examinador_1
              )}
              onChange={(selectedOption) =>
                setJuradoExaminador1(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar docente..."
              className="basic-single z-20"
              classNamePrefix="select"
              isDisabled={loading}
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Jurado Examinador 2</label>
            <Select
              options={juradoExaminador2Options}
              value={juradoExaminador2Options.find(
                (option) => option.value === jurado_examinador_2
              )}
              onChange={(selectedOption) =>
                setJuradoExaminador2(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar docente..."
              className="basic-single z-10"
              classNamePrefix="select"
              required
              isDisabled={loading}
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Asesor</label>
            <Select
              options={asesorOptions}
              value={asesorOptions.find((option) => option.value === asesor)}
              onChange={(selectedOption) =>
                setAsesor(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar docente..."
              className="basic-single z-10"
              classNamePrefix="select"
              isDisabled={loading}
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Día</label>
            <input
              type="date"
              value={dia}
              onChange={(e) => setDia(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            />
          </div>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["TimePicker"]}>
              <TimePicker
                label="Hora"
                value={hora ? dayjs(hora, "HH:mm:ss") : null}
                onChange={(newValue) =>
                  setHora(newValue ? newValue.format("HH:mm:ss") : "")
                }
                disabled={loading}
              />
            </DemoContainer>
          </LocalizationProvider>

          <div>
            <label className="text-sm block mb-1">Lugar</label>
            <input
              type="text"
              value={lugar}
              onChange={(e) => setLugar(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Estado</label>
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
              disabled={loading}
            >
              <option value="">Seleccionar</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Finalizado">Finalizado</option>
            </select>
          </div>
        </div>
        <div className="flex gap-4 mt-4">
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
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
