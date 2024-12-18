"use client";
import { useSilabusForm } from "@/src/app/hooks/Silabus/useSilabusForm";
import { Eye } from "lucide-react";
import Select from "react-select";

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
    pdfUrl,
    setEntregado,
    handleCancel,
    setIdCurso,
    setIdDocente,
    setIdPrograma,
    setIdSemestre,
    setPdf,
  } = useSilabusForm(silabusId, onSilabusChange, onSubmitSuccess);

  const cursosOptions = cursos.map((curso) => ({
    value: curso.id_curso,
    label: curso.nombre,
  }));

  const docentesOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  return (
    <div className="w-full ">
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campo de selección de Curso */}
          <div>
            <label
              htmlFor="id_curso"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Curso
            </label>
            <Select
              options={cursosOptions}
              value={
                cursosOptions.find((curso) => curso.value === id_curso) || null
              }
              onChange={(selectedOption) =>
                setIdCurso(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar curso..."
              className="basic-single"
              classNamePrefix="select"
              required
              isLoading={loading}
            />
          </div>

          {/* Campo de selección de Docente */}
          <div>
            <label
              htmlFor="id_docente"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Docente
            </label>
            <Select
              options={docentesOptions}
              value={
                docentesOptions.find(
                  (docente) => docente.value === id_docente
                ) || null
              }
              onChange={(selectedOption) =>
                setIdDocente(selectedOption?.value ?? 0)
              }
              isClearable
              placeholder="Buscar docente..."
              className="basic-single"
              classNamePrefix="select"
              required
              isLoading={loading}
            />
          </div>

          {/* Campo de selección de Programa */}
          <div>
            <label
              htmlFor="id_programa"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Programa
            </label>
            <select
              id="id_programa"
              name="id_programa"
              value={id_programa}
              onChange={(e) => setIdPrograma(Number(e.target.value))}
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
              required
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
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Semestre
            </label>
            <select
              id="id_semestre"
              name="id_semestre"
              value={id_semestre}
              onChange={(e) => setIdSemestre(Number(e.target.value))}
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
              required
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
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              PDF
            </label>
            <div className="flex items-center gap-2">
              <input
                type="file"
                id="pdf"
                name="pdf"
                accept="application/pdf"
                onChange={(e) =>
                  setPdf(e.target.files ? e.target.files[0] : null)
                }
                className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-indigo-500 focus:border-indigo-500"
              />
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  <Eye />
                </a>
              )}
            </div>
          </div>

          {/* Campo de selección de Entregado */}
          <div>
            <label
              htmlFor="entregado"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Entregado
            </label>
            <select
              id="entregado"
              name="entregado"
              value={entregado}
              onChange={(e) => setEntregado(Number(e.target.value))}
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              <option value="">Seleccione una opción</option>
              <option value="0">No</option>
              <option value="1">Sí</option>
            </select>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="mt-6 flex justify-start gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
