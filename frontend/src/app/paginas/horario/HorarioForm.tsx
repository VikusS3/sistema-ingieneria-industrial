"use client";
import { useHorarioForm } from "@/src/app/hooks/Horario/useHorarioForm";
import { useEffect, useState } from "react";
import Select from "react-select";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";
import { HorarioFormProps } from "../../types/Horario";

export default function HorarioForm({
  horarioId,
  onHorarioChange,
  onSubmitSuccess,
}: HorarioFormProps) {
  const {
    hora_inicio,
    hora_fin,
    dia,
    id_aula,
    id_curso,
    link_meet,
    id_docente,
    id_semestre,
    estado,
    modalidad,
    aulas,
    cursos,
    docentes,
    semestres,
    loading,
    setHoraInicio,
    setHoraFin,
    setDia,
    setLinkMeet,
    setIdAula,
    setIdCurso,
    setIdDocente,
    setIdSemestre,
    setEstado,
    setModalidad,
    handleCancel,
    handleSubmit,
  } = useHorarioForm(horarioId, onHorarioChange, onSubmitSuccess);
  // const router = useRouter();
  const [horaError, setHoraError] = useState(false);

  //funcion para verificar que la hora de fin no sea menor a la hora de inicio
  useEffect(() => {
    if (hora_inicio && hora_fin) {
      const horaInicio = new Date(`01/01/2000 ${hora_inicio}`);
      const horaFin = new Date(`01/01/2000 ${hora_fin}`);
      if (horaFin < horaInicio) {
        setHoraError(true);
      } else {
        setHoraError(false);
      }
    }
  }, [hora_inicio, hora_fin]);

  const aulaOptions = aulas.map((aula) => ({
    value: aula.id_aula,
    label: aula.nombre,
  }));

  const docentesOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: `${docente.nombre} ${docente.apellido}`,
  }));

  const cursoOptions = cursos.map((curso) => ({
    value: curso.id_curso,
    label: `${curso.nombre} (Sección: ${curso.seccion}) - ${curso.programa.nombre}`,
  }));

  const semestreOptions = semestres.map((semestre) => ({
    value: semestre.id_semestre,
    label: semestre.nombre,
  }));

  useEffect(() => {
    if (modalidad === "virtual") {
      setIdAula(null); // o null, según cómo lo manejes
    }
  }, [modalidad, setIdAula]);

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["TimePicker"]}>
              <TimePicker
                label="Hora Inicio"
                value={hora_inicio ? dayjs(hora_inicio, "HH:mm:ss") : null}
                onChange={(newValue) =>
                  setHoraInicio(newValue ? newValue.format("HH:mm:ss") : "")
                }
                disabled={loading}
                className="w-full"
              />
            </DemoContainer>
          </LocalizationProvider>

          <div>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["TimePicker"]}>
                <TimePicker
                  label="Hora Fin"
                  value={hora_fin ? dayjs(hora_fin, "HH:mm:ss") : null}
                  onChange={(newValue) =>
                    setHoraFin(newValue ? newValue.format("HH:mm:ss") : "")
                  }
                  disabled={loading}
                  className="w-full"
                />
              </DemoContainer>
              {horaError && (
                <p className="text-red-500 text-sm">
                  La hora de fin no puede ser menor a la hora de inicio
                </p>
              )}
            </LocalizationProvider>
          </div>

          <div>
            <label className="text-sm block mb-1">Día</label>
            <select
              value={dia}
              onChange={(e) => setDia(e.target.value)}
              required
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value="">Seleccionar</option>
              <option value="Lunes">Lunes</option>
              <option value="Martes">Martes</option>
              <option value="Miercoles">Miércoles</option>
              <option value="Jueves">Jueves</option>
              <option value="Viernes">Viernes</option>
              <option value="Sabado">Sábado</option>
              <option value="Domingo">Domingo</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Aula</label>
            <div className="flex items-center gap-2 justify-center">
              <Select
                options={aulaOptions}
                value={aulaOptions.find((option) => option.value === id_aula)}
                onChange={(selectedOption) =>
                  setIdAula(selectedOption?.value ?? 0)
                }
                isDisabled={loading || modalidad !== "presencial"}
                isClearable
                placeholder={
                  modalidad === "virtual"
                    ? "No se requiere aula (virtual)"
                    : "Buscar aula..."
                }
                className="basic-single w-full"
                classNamePrefix="select"
              />

              {/* 
              <button
                type="button"
                className="flex items-center gap-2 text-blue-500"
                onClick={() => router.push("/paginas/aulas")}
              >
                <Plus size={16} />
              </button> */}
            </div>
          </div>
          <div>
            <label className="text-sm block mb-1">Curso</label>

            <Select
              options={cursoOptions}
              value={cursoOptions.find((option) => option.value === id_curso)}
              onChange={(selectedOption) =>
                setIdCurso(selectedOption?.value ?? 0)
              }
              isDisabled={loading}
              isClearable
              placeholder="Buscar curso..."
              className="basic-single"
              classNamePrefix="select"
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Docente</label>

            <Select
              options={docentesOptions}
              value={docentesOptions.find(
                (option) => option.value === id_docente
              )}
              onChange={(selectedOption) =>
                setIdDocente(selectedOption?.value ?? 0)
              }
              isDisabled={loading}
              isClearable
              placeholder="Buscar docente..."
              className="basic-single"
              classNamePrefix="select"
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Semestre</label>
            <Select
              options={semestreOptions}
              value={semestreOptions.find(
                (option) => option.value === id_semestre
              )}
              onChange={(selectedOption) =>
                setIdSemestre(selectedOption?.value ?? 0)
              }
              isDisabled={loading}
              isClearable
              placeholder="Buscar semestre..."
              className="basic-single"
              classNamePrefix="select"
              required
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Link Meet</label>
            <input
              type="text"
              value={link_meet}
              onChange={(e) => setLinkMeet(e.target.value)}
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Estado</label>
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              disabled={loading}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value="">Seleccionar</option>
              <option value="pendiente">Pendiente</option>
              <option value="en_curso">En Curso</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Modalidad</label>
            <select
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value)}
              disabled={loading}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value="">Seleccionar</option>
              <option value="presencial">Presencial</option>
              <option value="virtual">Virtual</option>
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
