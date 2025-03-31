/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pencil, ShieldBan } from "lucide-react";
import { EventosTableProps } from "@/src/app/types/Eventos";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableEventos: React.FC<EventosTableProps> = ({
  eventos,
  onEventoChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("tipo", "EVENTO", 150),
    createColumn("nombre", "NOMBRE", 150),
    createColumn("dia", "DÍA", 150),
    createColumn("hora", "HORA", 150),
    createColumn("lugar", "LUGAR", 150),
    createColumn("ponentes", "PONENTES", 150),
    createColumn("detalles", "DETALLES", 150),
    createColumn("estado", "ESTADO", 150),
    createColumn("acciones", "ACCIONES", 150, (params) => (
      <div className="flex space-x-2 justify-center items-center">
        <button
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          onClick={() => onEventoChange(params.row.id)}
        >
          <Pencil size={20} />
        </button>
        <button
          className={`p-2 rounded ${
            params.row.estado === "Activo"
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
          onClick={() =>
            params.row.estado === "Activo" && handleDelete(params.row.id)
          }
          disabled={params.row.estado !== "Activo"}
        >
          <ShieldBan size={20} />
        </button>
      </div>
    )),
  ];

  const rows = eventos.map((evento) => ({
    id: evento.id_evento,
    ...evento,
  }));

  const getRowClassForEvento = (params: any) => {
    return params.row.estado === "Activo" ? "active-row" : "inactive-row";
  };
  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        getRowClassName={getRowClassForEvento}
        sx={{
          "& .active-row": {
            backgroundColor: "#fdfdfd", // Verde para filas activas
          },
          "& .inactive-row": {
            backgroundColor: "#ffe0e0", // Rojo para filas inactivas
            "&:hover": {
              backgroundColor: "#ffe0e0", // Evita que el hover cambie el color
              cursor: "not-allowed", // Cambia el cursor para indicar que está deshabilitado
            },
          },
        }}
        //comentario test
        pageSizeOptions={[7, 14, 32]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
