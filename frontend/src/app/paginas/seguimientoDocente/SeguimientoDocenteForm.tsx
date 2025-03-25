import { useState } from "react";
import { useCursos } from "@/src/app/hooks/Cursos/useCursos";
import { useDocentes } from "@/src/app/hooks/Docentes/useDocentes";
import Select from "react-select";

interface SeguimientoDocenteFormProps {
  addSeguimiento: (id_docente: number, id_curso: number) => Promise<void>;
  loading: boolean;
}

const SeguimientoDocenteForm: React.FC<SeguimientoDocenteFormProps> = ({
  addSeguimiento,
  loading,
}) => {
  const { cursos } = useCursos(false);
  const { docentes } = useDocentes(false);
  const [idDocente, setIdDocente] = useState<number>(0);
  const [idCurso, setIdCurso] = useState<number>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (idDocente > 0 && idCurso > 0) {
      await addSeguimiento(idDocente, idCurso);
      setIdDocente(0);
      setIdCurso(0);
    }
  };

  const docenteOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: `${docente.nombre} `,
  }));

  const cursoOptions = cursos.map((curso) => ({
    value: curso.id_curso,
    label: `${curso.nombre} - ${curso.programa.nombre}`,
  }));

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border p-4 rounded-lg shadow-md"
    >
      <h2 className="text-lg font-semibold">Registrar Seguimiento</h2>
      <div>
        <label>Docente ID:</label>
        <Select
          options={docenteOptions}
          value={docenteOptions.find((option) => option.value === idDocente)}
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
        <label>Curso ID:</label>
        <Select
          options={cursoOptions}
          value={cursoOptions.find((option) => option.value === idCurso)}
          onChange={(selectedOption) => setIdCurso(selectedOption?.value ?? 0)}
          isDisabled={loading}
          isClearable
          placeholder="Buscar curso..."
          className="basic-single"
          classNamePrefix="select"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">
        Registrar
      </button>
    </form>
  );
};

export default SeguimientoDocenteForm;
