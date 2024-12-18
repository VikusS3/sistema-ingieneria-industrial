import { HorarioTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  // { field: "id", headerName: "ID", hideable: true, width: 50 },
  { field: "hora_inicio", headerName: "Hora Inicio", width: 150 },
  { field: "hora_fin", headerName: "Hora Fin", width: 150 },
  { field: "dia", headerName: "Día", width: 100 },
  { field: "id_aula", headerName: "Aula", width: 100 },
  { field: "id_curso", headerName: "Curso", width: 100 },
  { field: "id_docente", headerName: "Docente", width: 100 },
  { field: "id_semestre", headerName: "Semestre", width: 100 },
  { field: "estado", headerName: "Estado", width: 100 },
  { field: "modalidad", headerName: "Modalidad", width: 150 },
];

export const TableHorarioUser: React.FC<HorarioTableUserProps> = ({
  horarios,
}) => {
  const rows = horarios.map((horario, index) => ({
    id: index + 1,
    hora_inicio: horario.hora_inicio,
    hora_fin: horario.hora_fin,
    dia: horario.dia,
    id_aula: horario.aula.nombre,
    id_curso: horario.curso.nombre,
    id_docente: horario.docente.nombre,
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

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        pageSizeOptions={[8, 16, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
