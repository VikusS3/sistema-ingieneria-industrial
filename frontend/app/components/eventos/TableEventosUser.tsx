import { EventosTableUserProps } from "@/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  { field: "tipo", headerName: "Tipo", width: 150 },
  { field: "nombre", headerName: "Nombre", width: 150 },
  { field: "dia", headerName: "Día", width: 110 },
  { field: "hora", headerName: "Hora", width: 110 },
  { field: "lugar", headerName: "Lugar", width: 150 },
  { field: "ponentes", headerName: "Ponentes", width: 150 },
  { field: "detalles", headerName: "Detalles", width: 200 },
  { field: "estado", headerName: "Estado", width: 110 },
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
