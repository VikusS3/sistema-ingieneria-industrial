/* eslint-disable @typescript-eslint/no-explicit-any */
import { SustentacionesTableUserProps } from "@/src/app/types/Sustentaciones";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nombre_sustentador", "POST GRADUANDO", 200),
  createColumn("grado_sustentar", "GRADO A OBTENER", 150),
  createColumn("mencion", "MENCIÓN", 150),
  createColumn("nombre_tesis", "NOMBRE DE LA TESIS", 250),
  createColumn("jurado_presidente", "PRESIDENTE", 200),
  createColumn("jurado_examinador_1", "EXAMINADOR 1", 200),
  createColumn("jurado_examinador_2", "EXAMINADOR 2", 200),
  createColumn("asesor", "ASESOR", 200),
  createColumn("dia", "DÍA", 150),
  createColumn("hora", "HORA", 150),
  createColumn("lugar", "LUGAR", 200),
  createColumn("estado", "ESTADO", 150),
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
