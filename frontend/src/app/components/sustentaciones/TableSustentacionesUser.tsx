/* eslint-disable @typescript-eslint/no-explicit-any */
import { SustentacionesTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  { field: "nombre_sustentador", headerName: "POST GRADUANDO", width: 200 },
  { field: "grado_sustentar", headerName: "GRADO A OBTENER", width: 150 },
  { field: "mencion", headerName: "MENCIÓN", width: 150 },
  { field: "nombre_tesis", headerName: "NOMBRE DE LA TESIS", width: 250 },
  { field: "jurado_presidente", headerName: "PRESIDENTE", width: 200 },
  {
    field: "jurado_examinador_1",
    headerName: "EXAMINADOR 1",
    width: 200,
  },
  {
    field: "jurado_examinador_2",
    headerName: "EXAMINADOR 2",
    width: 200,
  },
  { field: "asesor", headerName: "ASESOR", width: 200 },
  { field: "dia", headerName: "DÍA", width: 150 },
  { field: "hora", headerName: "HORA", width: 150 },
  { field: "lugar", headerName: "LUGAR", width: 200 },
  { field: "estado", headerName: "ESTADO", width: 150 },
];

export const TableSustentacionesUser: React.FC<
  SustentacionesTableUserProps
> = ({ sustentaciones }) => {
  const rows = sustentaciones.map((sustentacion) => ({
    id: sustentacion.id_sustentacion,
    nombre_sustentador: sustentacion.nombre_sustentador,
    grado_sustentar: sustentacion.grado_sustentar,
    mencion: sustentacion.mencion,
    nombre_tesis: sustentacion.nombre_tesis,
    jurado_presidente: sustentacion.jurado_presidente.nombre,
    jurado_examinador_1: sustentacion.jurado_examinador_1.nombre,
    jurado_examinador_2: sustentacion.jurado_examinador_2.nombre,
    asesor: sustentacion.asesor.nombre,
    dia: sustentacion.dia,
    hora: sustentacion.hora,
    lugar: sustentacion.lugar,
    estado: sustentacion.estado,
  }));

  const getRowClassSustentacion = (params: any) => {
    return params.row.estado === "Pendiente" ? "active-row" : "inactive-row";
  };

  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        getRowClassName={getRowClassSustentacion}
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
        pageSizeOptions={[7, 14, 21]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
