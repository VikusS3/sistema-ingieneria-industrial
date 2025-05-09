import { HorarioTableProps } from "@/src/app/types/Horario";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";
export const TableHorario: React.FC<HorarioTableProps> = ({
  horarios,
  onHorarioChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("hora_inicio", "HORA INICIO", 150),
    createColumn("hora_fin", "HORA FIN", 150),
    createColumn("dia", "DÍA", 100),
    createColumn("link_meet", "LINK MEET", 200, (params) => (
      <a
        href={params.row.link_meet}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 underline hover:text-blue-700"
      >
        {params.row.link_meet}
      </a>
    )),
    createColumn("id_aula", "AULA", 100),
    createColumn("codigo_programa", "PROGRAMA", 100),
    createColumn("id_curso", "CURSO", 250),
    createColumn("seccion", "SECCIÓN", 100),
    createColumn("id_docente", "DOCENTE", 200),
    createColumn("id_semestre", "SEMESTRE", 100),
    createColumn("estado", "ESTADO", 100),
    createColumn("modalidad", "MODALIDAD", 150),
    createColumn("acciones", "ACCIONES", 150, (params) => (
      <div className="flex justify-center gap-2">
        <button
          onClick={() => onHorarioChange(params.row.id)}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Pencil />
        </button>
        <button
          className="p-2 rounded bg-red-500 text-white hover:bg-red-600 transition duration-200"
          onClick={() => handleDelete(params.row.id)}
        >
          <Trash2 />
        </button>
      </div>
    )),
  ];

  const rows = horarios.map((horario) => ({
    id: horario.id_horario,
    hora_inicio: horario.hora_inicio,
    hora_fin: horario.hora_fin,
    link_meet: horario.link_meet,
    dia: horario.dia,
    codigo_programa: horario.curso.programa.codigo,
    id_aula: horario.aula?.nombre || "No asignada",
    id_curso: horario.curso.nombre,
    seccion: horario.curso.seccion,
    id_docente: horario.docente.nombre + " " + horario.docente.apellido,
    id_semestre: horario.semestre.nombre,
    estado: horario.estado,
    modalidad: horario.modalidad,
  }));

  //crea una funcion para que si el nombre es en_curso del estado sea En Curso
  rows.forEach((row) => {
    if (row.estado === "en_curso") {
      row.estado = "En Curso";
    }
  });

  // Función para asignar clases de Tailwind CSS a las filas
  const getRowClassName = () => {
    return "bg-slate-200 hover:bg-slate-400 cursor-pointer";
  };

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        pagination
        pageSizeOptions={[8, 12, 18, 24]}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        getRowClassName={getRowClassName}
      />
    </div>
  );
};
