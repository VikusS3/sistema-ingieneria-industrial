import { useState } from "react";
import { useCursos } from "@/src/app/hooks/Cursos/useCursos";
import { useDocentes } from "@/src/app/hooks/Docentes/useDocentes";
import { useNavigateTo } from "../../utils/navigationUtils";
import Select from "react-select";
import { SeguimientoDocente } from "../../types/SeguimientoDocenteType";

interface SeguimientoDocenteFormProps {
  addSeguimiento: (
    id_docente: number,
    id_curso: number
  ) => Promise<SeguimientoDocente>;
  loading: boolean;
}

const SeguimientoDocenteForm: React.FC<SeguimientoDocenteFormProps> = ({
  addSeguimiento,
  loading,
}) => {
  const { cursos } = useCursos();
  const { docentes } = useDocentes();
  const [idDocente, setIdDocente] = useState<number>(0);
  const [idCurso, setIdCurso] = useState<number>(0);
  const { navigateTo } = useNavigateTo();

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
    label: `${docente.nombre} ${docente.apellido}`,
  }));

  const cursoOptions = cursos.map((curso) => ({
    value: curso.id_curso,
    label: `${curso.nombre} (${curso.programa.nombre}) - Ciclo: ${curso.ciclo}- Sección: ${curso.seccion}`,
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
      <div className="w-full flex justify-between items-center">
        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">
          Registrar
        </button>
        <button
          onClick={() => navigateTo("./seguimientoDocente/reportes")}
          type="button"
          className="bg-green-500 text-white p-2 rounded-md"
        >
          Ir a Reportes
        </button>
      </div>
    </form>
  );
};

export default SeguimientoDocenteForm;
