"use client";
import { FormularioTableProps } from "@/src/app/types/Formulario";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "@/src/app/utils/createColumns";

const FormularioTableUsuario: React.FC<FormularioTableProps> = ({
  formularios,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombre", "NOMBRE", 300),
    createColumn("descripcion", "DESCRIPCIÓN", 200),
    createColumn("creado_por", "CREADO POR", 150),
    createColumn("estado", "ESTADO", 150),
  ];

  const rows = formularios.map((formulario) => ({
    ...formulario,
    id: formulario.id,
    estado:
      formulario.estado === 1
        ? "Activo"
        : formulario.estado === 0
        ? "Inactivo"
        : formulario.estado,
  }));

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        getRowClassName={(params) =>
          params.row.estado === "Activo" ? "active-row" : "inactive-row"
        }
        sx={{
          "& .active-row": { backgroundColor: "#fdfdfd" },
          "& .inactive-row": {
            backgroundColor: "#fc8698",
            ":hover": { backgroundColor: "#fc8698" },
          },
        }}
        pageSizeOptions={[7, 12, 18, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default FormularioTableUsuario;
