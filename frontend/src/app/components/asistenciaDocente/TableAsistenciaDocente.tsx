import { Plus } from "lucide-react";
import { RegistroHorarioTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableRegistroAsistenciaDocente: React.FC<
  RegistroHorarioTableProps
> = ({ registroHorarios, onRegistroHorarioChange }) => {
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "fecha", headerName: "FECHA", width: 150 },
    { field: "semana", headerName: "SEMANA", width: 70 },
    { field: "hora_entrada", headerName: "HORA DE ENTRADA", width: 200 },
    { field: "hora_salida", headerName: "HORA DE SALIDA", width: 150 },
    { field: "justificacion", headerName: "JUSTIFICACIÓN", width: 200 },
    { field: "docente", headerName: "DOCENTE", width: 150 },
    { field: "curso", headerName: "CURSO", width: 150 },
    { field: "semestre", headerName: "SEMESTRE", width: 150 },
    {
      field: "acciones",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => {
              console.log("Registro ID:", params.row.id_horario);
              onRegistroHorarioChange(params.row.id_horario);
            }}
            className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
          >
            <Plus />
          </button>
        </div>
      ),
    },
  ];

  const rows = registroHorarios.map((registroHorarios, index) => ({
    id: index + 1,
    id_horario: registroHorarios.id_horario,
    fecha: registroHorarios.fecha,
    semana: registroHorarios.semana,
    hora_entrada: registroHorarios.hora_entrada,
    hora_salida: registroHorarios.hora_salida,
    justificacion: registroHorarios.justificacion,
    docente: registroHorarios.docente,
    curso: registroHorarios.curso,
    semestre: registroHorarios.semestre,
  }));

  const getRowClassName = () => {
    return "bg-gray-100 hover:bg-gray-200 cursor-pointer";
  };

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        initialState={{
          pagination: { paginationModel: { pageSize: 6, page: 0 } },
        }}
        getRowClassName={getRowClassName}
        pagination
        pageSizeOptions={[6, 12, 18, 24]}
      />
    </div>
  );
};
