import { HorarioTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  // { field: "id", headerName: "ID", hideable: true, width: 50 },
  createColumn("hora_inicio", "HORA INICIO", 150),
  createColumn("hora_fin", "HORA FIN", 150),
  createColumn("dia", "DÍA", 100),
  createColumn("id_aula", "AULA", 100),
  createColumn("id_curso", "CURSO", 250),
  createColumn("id_docente", "DOCENTE", 200),
  createColumn("id_semestre", "SEMESTRE", 100),
  createColumn("estado", "ESTADO", 100),
  createColumn("modalidad", "MODALIDAD", 150),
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
