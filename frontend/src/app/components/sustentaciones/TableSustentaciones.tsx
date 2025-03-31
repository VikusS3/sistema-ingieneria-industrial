/* eslint-disable @typescript-eslint/no-explicit-any */
import { SustentacionesTableProps } from "@/src/app/types/Sustentaciones";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableSustentaciones: React.FC<SustentacionesTableProps> = ({
  sustentaciones,
  onSustentacionChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombre_sustentador", "POST GRADUANDO", 200),
    createColumn("grado_sustentar", "GRADO A OBTENER", 150),
    createColumn("mencion", "MENCIÓN", 150),
    createColumn("nombre_tesis", "NOMBRE DE LA TESIS", 250),
    createColumn("jurado_presidente", "PRESIDENTE", 200),
    createColumn("jurado_examinador_1", "EXAMINADOR 1", 200),
    createColumn("jurado_examinador_2", "EXAMINADOR 2", 200),
    createColumn("asesor", "ASESOR", 200),
    createColumn("dia", "DÍA", 110),
    createColumn("hora", "HORA", 100),
    createColumn("lugar", "LUGAR", 200),
    createColumn("estado", "ESTADO", 110),
    createColumn("actions", "ACCIONES", 150, (params) => (
      <div className="flex space-x-2 justify-center items-center">
        <button
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
          onClick={() => onSustentacionChange(params.row.id)}
        >
          <Pencil size={20} />
        </button>
        <button
          className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
          onClick={() => handleDelete(params.row.id)}
        >
          <Trash2 size={20} />
        </button>
      </div>
    )),
  ];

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
