import { MesaDeAyudaTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableMesaAyudaUser: React.FC<MesaDeAyudaTableUserProps> = ({
  mesaDeAyuda,
}) => {
  const columns: GridColDef[] = [
    {
      field: "nombres_apellidos",
      headerName: "NOMBRES Y APELLIDOS",
      width: 200,
    },
    {
      field: "correo",
      headerName: "CORREO",
      width: 200,
    },
    {
      field: "numero_celular",
      headerName: "NÚMERO CELULAR",
      width: 150,
    },

    {
      field: "tema",
      headerName: "TEMA",
      width: 200,
    },
    {
      field: "descripcion",
      headerName: "DESCRIPCIÓN",
      width: 300,
    },
    {
      field: "prioridad",
      headerName: "PRIORIDAD",
      width: 150,
    },
    {
      field: "fecha_hora_atencion",
      headerName: "FECHA Y HORA DE ATENCIÓN",
      width: 200,
    },
  ];

  const rows = mesaDeAyuda.map((mesaAyuda) => ({
    id: mesaAyuda.id_mesa_de_ayuda,
    nombres_apellidos: mesaAyuda.nombres_apellidos,
    correo: mesaAyuda.correo,
    numero_celular: mesaAyuda.numero_celular,
    tema: mesaAyuda.tema,
    descripcion: mesaAyuda.descripcion,
    prioridad: mesaAyuda.prioridad,
    fecha_hora_atencion: mesaAyuda.fecha_hora_atencion,

    estado: mesaAyuda.estado,
  }));
  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        getRowClassName={(params) =>
          params.row.estado === "abierto" ? "active-row" : "inactive-row"
        }
        sx={{
          "& .active-row": { backgroundColor: "#83ff77" },
          "& .inactive-row": { backgroundColor: "#ff778b" },
          "& .MuiDataGrid-columnHeaders": { backgroundColor: "#e0e0e0" },
          "& .MuiDataGrid-footerContainer": { backgroundColor: "#e0e0e0" },
        }}
      />

      <div style={{ marginTop: "10px" }}>
        <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>
          * Verde para solicitudes abiertas, rojo para solicitudes cerradas
        </p>
      </div>
    </div>
  );
};
