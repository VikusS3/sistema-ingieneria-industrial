/* eslint-disable @typescript-eslint/no-explicit-any */
import { EventosTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  { field: "tipo", headerName: "EVENTO", width: 150 },
  { field: "nombre", headerName: "NOMBRE", width: 150 },
  { field: "dia", headerName: "DÍA", width: 110 },
  { field: "hora", headerName: "HORA", width: 110 },
  { field: "lugar", headerName: "LUGAR", width: 150 },
  { field: "ponentes", headerName: "PONENTES", width: 150 },
  { field: "detalles", headerName: "DETALLES", width: 200 },
  { field: "estado", headerName: "ESTADO", width: 110 },
];

export const TableEventosUser: React.FC<EventosTableUserProps> = ({
  eventos,
}) => {
  const rows = eventos.map((evento) => ({
    id: evento.id_evento,
    tipo: evento.tipo,
    nombre: evento.nombre,
    dia: evento.dia,
    hora: evento.hora,
    lugar: evento.lugar,
    ponentes: evento.ponentes,
    detalles: evento.detalles,
    estado: evento.estado,
  }));

  const getRowClassForEvento = (params: any) => {
    return params.row.estado === "Activo" ? "active-row" : "inactive-row";
  };
  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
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
        pageSizeOptions={[5, 10, 20]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
