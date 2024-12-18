/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pencil, ShieldBan } from "lucide-react";
import { EventosTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableEventos: React.FC<EventosTableProps> = ({
  eventos,
  onEventoChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    { field: "tipo", headerName: "EVENTO", flex: 1 },
    { field: "nombre", headerName: "NOMBRE", flex: 1 },
    { field: "dia", headerName: "DÍA", flex: 1 },
    { field: "hora", headerName: "HORA", flex: 1 },
    { field: "lugar", headerName: "LUGAR", flex: 1 },
    { field: "ponentes", headerName: "PONENTES", flex: 1 },
    { field: "detalles", headerName: "DETALLES", flex: 1 },
    { field: "estado", headerName: "ESTADO", flex: 1 },
    {
      field: "acciones",
      headerName: "ACCIONES",
      flex: 1,
      renderCell: (params) => (
        <div className="flex space-x-2 justify-center items-center">
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            onClick={() => onEventoChange(params.row.id)}
          >
            <Pencil size={20} />
          </button>
          <button
            className={`px-3 py-2 rounded ${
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
      ),
    },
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
        pageSizeOptions={[7, 14, 32]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
