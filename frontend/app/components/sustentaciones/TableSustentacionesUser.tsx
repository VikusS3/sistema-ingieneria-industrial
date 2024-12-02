import { SustentacionesTableUserProps } from "@/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const columns: GridColDef[] = [
  { field: "nombre_sustentador", headerName: "Nombre Sustentador", width: 200 },
  { field: "grado_sustentar", headerName: "Grado a Sustentar", width: 150 },
  { field: "mencion", headerName: "Mención", width: 150 },
  { field: "nombre_tesis", headerName: "Nombre de la Tesis", width: 250 },
  { field: "jurado_presidente", headerName: "Jurado Presidente", width: 200 },
  {
    field: "jurado_examinador_1",
    headerName: "Jurado Examinador 1",
    width: 200,
  },
  {
    field: "jurado_examinador_2",
    headerName: "Jurado Examinador 2",
    width: 200,
  },
  { field: "asesor", headerName: "Asesor", width: 200 },
  { field: "dia", headerName: "Día", width: 150 },
  { field: "hora", headerName: "Hora", width: 150 },
  { field: "lugar", headerName: "Lugar", width: 200 },
  { field: "estado", headerName: "Estado", width: 150 },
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
