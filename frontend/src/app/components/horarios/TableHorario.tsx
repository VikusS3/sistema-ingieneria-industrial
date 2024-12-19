import { HorarioTableProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
export const TableHorario: React.FC<HorarioTableProps> = ({
  horarios,
  onHorarioChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    { field: "hora_inicio", headerName: "HORA INICIO", width: 150 },
    { field: "hora_fin", headerName: "HORA FIN", width: 150 },
    { field: "dia", headerName: "DÍA", width: 100 },
    { field: "id_aula", headerName: "AULA", width: 100 },
    { field: "id_curso", headerName: "CURSO", width: 250 },
    { field: "id_docente", headerName: "DOCENTE", width: 200 },
    { field: "id_semestre", headerName: "SEMESTRE", width: 100 },
    { field: "estado", headerName: "ESTADO", width: 100 },
    { field: "modalidad", headerName: "MODALIDAD", width: 150 },
    {
      field: "acciones",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => onHorarioChange(params.row.id)}
            className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
          >
            <Pencil />
          </button>
          <button
            className="px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition duration-200"
            onClick={() => handleDelete(params.row.id)}
          >
            <Trash2 />
          </button>
        </div>
      ),
    },
  ];

  const rows = horarios.map((horario) => ({
    id: horario.id_horario,
    hora_inicio: horario.hora_inicio,
    hora_fin: horario.hora_fin,
    dia: horario.dia,
    id_aula: horario.aula.nombre,
    id_curso: horario.curso.nombre,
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
          pagination: { paginationModel: { pageSize: 6, page: 0 } },
        }}
        pagination
        pageSizeOptions={[6, 12, 18, 24]}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        getRowClassName={getRowClassName}
      />
    </div>
  );
};
