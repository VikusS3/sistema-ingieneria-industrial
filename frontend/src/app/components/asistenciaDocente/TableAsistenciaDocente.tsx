import { Plus } from "lucide-react";
import { RegistroHorarioTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

import { createColumn } from "../../utils/createColumns";
export const TableRegistroAsistenciaDocente: React.FC<
  RegistroHorarioTableProps
> = ({ registroHorarios, onRegistroHorarioChange }) => {
  const columns: GridColDef[] = [
    createColumn("fecha_exacta_inicio", "INICIO SEMANA", 150),
    createColumn("semana", "SEMANA", 70),
    createColumn("hora_entrada", "HORA DE ENTRADA", 200),
    createColumn("hora_salida", "HORA DE SALIDA", 150),
    createColumn("justificaciones", "JUSTIFICACIÓN", 200),
    createColumn("docente", "DOCENTE", 150),
    createColumn("curso", "CURSO", 150),
    createColumn("semestre", "SEMESTRE", 150),
    createColumn("acciones", "ACCIONES", 150, (params) => (
      <div className="flex justify-center gap-2">
        <button
          onClick={() => {
            onRegistroHorarioChange(params.row.id_horario, params.row.semana);
          }}
          className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Plus />
        </button>
      </div>
    )),
  ];

  const rows = registroHorarios.map((registroHorarios, index) => ({
    id: index + 1,
    // id_horario: registroHorarios.id_horario,
    ...registroHorarios,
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
