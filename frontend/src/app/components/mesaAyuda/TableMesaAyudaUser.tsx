import { MesaDeAyudaTableUserProps } from "../../types/MesaDeAyuda";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableMesaAyudaUser: React.FC<MesaDeAyudaTableUserProps> = ({
  mesaDeAyuda,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombres_apellidos", "NOMBRES Y APELLIDOS", 200),
    createColumn("correo", "CORREO", 200),
    createColumn("numero_celular", "NÚMERO CELULAR", 150),
    createColumn("tema", "TEMA", 200),
    createColumn("descripcion", "DESCRIPCIÓN", 300),
    createColumn("prioridad", "PRIORIDAD", 150),
    createColumn("fecha_hora_atencion", "FECHA Y HORA DE ATENCIÓN", 200),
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
    <div style={{ height: "auto", width: "100%" }}>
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

      <div
        style={{
          marginTop: "10px",
          padding: "10px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                marginBottom: "4px",
              }}
            >
              <span style={{ fontWeight: "bold", color: "#10b981" }}>●</span>{" "}
              Verde: Solicitudes abiertas
            </p>
            <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>
              <span style={{ fontWeight: "bold", color: "#ef4444" }}>●</span>{" "}
              Rojo: Solicitudes cerradas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
