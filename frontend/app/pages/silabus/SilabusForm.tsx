"use client";
import { useSilabusForm } from "@/app/hooks/Silabus/useSilabusForm";

interface SilabusFormProps {
  silabusId?: number;
  onSilabusChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function SilabusForm({
  silabusId,
  onSilabusChange,
  onSubmitSuccess,
}: SilabusFormProps) {
  const {
    cursos,
    docentes,
    entregado,
    handleSubmit,
    loading,
    id_curso,
    id_docente,
    id_programa,
    id_semestre,
    programas,
    semestres,
    setEntregado,
    handleCancel,
    setIdCurso,
    setIdDocente,
    setIdPrograma,
    setIdSemestre,
    setPdf,
  } = useSilabusForm(silabusId, onSilabusChange, onSubmitSuccess);

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">Formulario de Sílabo</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campo de selección de Curso */}
          <div>
            <label
              htmlFor="id_curso"
              className="block text-sm font-medium text-gray-700"
            >
              Curso
            </label>
            <select
              id="id_curso"
              name="id_curso"
              value={id_curso}
              onChange={(e) => setIdCurso(Number(e.target.value))}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un curso</option>
              {cursos.map((curso) => (
                <option key={curso.id_curso} value={curso.id_curso}>
                  {curso.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Campo de selección de Docente */}
          <div>
            <label
              htmlFor="id_docente"
              className="block text-sm font-medium text-gray-700"
            >
              Docente
            </label>
            <select
              id="id_docente"
              name="id_docente"
              value={id_docente}
              onChange={(e) => setIdDocente(Number(e.target.value))}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un docente</option>
              {docentes.map((docente) => (
                <option key={docente.id_docente} value={docente.id_docente}>
                  {docente.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Campo de selección de Programa */}
          <div>
            <label
              htmlFor="id_programa"
              className="block text-sm font-medium text-gray-700"
            >
              Programa
            </label>
            <select
              id="id_programa"
              name="id_programa"
              value={id_programa}
              onChange={(e) => setIdPrograma(Number(e.target.value))}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un programa</option>
              {programas.map((programa) => (
                <option key={programa.id_programa} value={programa.id_programa}>
                  {programa.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Campo de selección de Semestre */}
          <div>
            <label
              htmlFor="id_semestre"
              className="block text-sm font-medium text-gray-700"
            >
              Semestre
            </label>
            <select
              id="id_semestre"
              name="id_semestre"
              value={id_semestre}
              onChange={(e) => setIdSemestre(Number(e.target.value))}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un semestre</option>
              {semestres.map((semestre) => (
                <option key={semestre.id_semestre} value={semestre.id_semestre}>
                  {semestre.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Campo de carga de archivo PDF */}
          <div>
            <label
              htmlFor="pdf"
              className="block text-sm font-medium text-gray-700"
            >
              PDF
            </label>
            <input
              type="file"
              id="pdf"
              name="pdf"
              accept="application/pdf"
              onChange={(e) =>
                setPdf(e.target.files ? e.target.files[0] : null)
              }
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          {/* Campo de selección de Entregado */}
          <div>
            <label
              htmlFor="entregado"
              className="block text-sm font-medium text-gray-700"
            >
              Entregado
            </label>
            <select
              id="entregado"
              name="entregado"
              value={entregado}
              onChange={(e) => setEntregado(Number(e.target.value))}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione una opción</option>
              <option value="0">No</option>
              <option value="1">Sí</option>
            </select>
          </div>
        </div>
        {/* Botón de envío */}
        <div className="mt-4 flex justify-end gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
