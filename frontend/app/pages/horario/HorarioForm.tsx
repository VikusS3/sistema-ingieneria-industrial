"use client";
import { useHorarioForm } from "@/app/hooks/Horario/useHorarioForm";
import { useEffect, useState } from "react";

interface HorarioFormProps {
  horarioId?: number;
  onHorarioChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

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
    setIdAula,
    setIdCurso,
    setIdDocente,
    setIdSemestre,
    setEstado,
    setModalidad,
    handleCancel,
    handleSubmit,
  } = useHorarioForm(horarioId, onHorarioChange, onSubmitSuccess);

  const [horaError, setHoraError] = useState(false);

  //funcion para verificar que la hora de fin no sea menor a la hora de inicio
  useEffect(() => {
    if (hora_inicio > hora_fin) {
      setHoraError(true);
    } else {
      setHoraError(false);
    }
  }, [hora_inicio, hora_fin]);

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">Formulario de Horarios</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm block mb-1">Hora Inicio</label>
            <input
              type="time"
              step={1}
              value={hora_inicio}
              disabled={loading}
              onChange={(e) => setHoraInicio(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="text-sm block mb-1">Hora Fin</label>
            <input
              type="time"
              value={hora_fin}
              step={1}
              onChange={(e) => setHoraFin(e.target.value)}
              required
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            />
            {horaError && (
              <p className="text-red-500 text-sm">
                La hora de fin no puede ser menor a la hora de inicio
              </p>
            )}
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
            <select
              value={id_aula}
              onChange={(e) => setIdAula(Number(e.target.value))}
              disabled={loading}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value={0}>Seleccionar</option>
              {aulas.map((aula) => (
                <option key={aula.id_aula} value={aula.id_aula}>
                  {aula.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Curso</label>
            <select
              value={id_curso}
              onChange={(e) => setIdCurso(Number(e.target.value))}
              required
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value={0}>Seleccionar</option>
              {cursos.map((curso) => (
                <option key={curso.id_curso} value={curso.id_curso}>
                  {curso.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Docente</label>
            <select
              value={id_docente}
              onChange={(e) => setIdDocente(Number(e.target.value))}
              required
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value={0}>Seleccionar</option>
              {docentes.map((docente) => (
                <option key={docente.id_docente} value={docente.id_docente}>
                  {docente.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm block mb-1">Semestre</label>
            <select
              value={id_semestre}
              onChange={(e) => setIdSemestre(Number(e.target.value))}
              required
              disabled={loading}
              className="input-primary w-full p-2 border border-gray-300 rounded"
            >
              <option value={0}>Seleccionar</option>
              {semestres.map((semestre) => (
                <option key={semestre.id_semestre} value={semestre.id_semestre}>
                  {semestre.nombre}
                </option>
              ))}
            </select>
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
