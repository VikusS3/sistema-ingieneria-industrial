import { Download, Pencil, Trash2 } from "lucide-react";
import { MesaDeAyudaTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableMesaAyuda: React.FC<MesaDeAyudaTableProps> = ({
  mesaDeAyuda,
  onMesaDeAyudaChange,
  handleDelete,
  handleDownloadFichaTecnica,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombres_apellidos", "NOMBRES Y APELLIDOS", 200),
    createColumn("correo", "CORREO", 200),
    createColumn("numero_celular", "NÚMERO CELULAR", 150),
    createColumn("tema", "TEMA", 200),
    createColumn("descripcion", "DESCRIPCIÓN", 300),
    createColumn("prioridad", "PRIORIDAD", 150),
    createColumn("fecha_hora_atencion", "FECHA Y HORA DE ATENCIÓN", 200),

    createColumn("acciones", "ACCIONES", 150, (params) => (
      <div className="flex justify-center gap-2">
        <button
          onClick={() => onMesaDeAyudaChange(params.row.id)}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Pencil />
        </button>
        <button
          className="px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition duration-200"
          onClick={() => handleDelete(params.row.id)}
        >
          <Trash2 />
        </button>
        {params.row.estado === "cerrado" && (
          <button
            className="px-3 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition duration-200"
            onClick={() =>
              handleDownloadFichaTecnica(params.row.nombres_apellidos)
            }
          >
            <Download />
          </button>
        )}
      </div>
    )),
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
          "& .active-row:hover": { backgroundColor: "#83ff77" },
          "& .inactive-row:hover": { backgroundColor: "#ff778b" },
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
          <div>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                marginBottom: "4px",
              }}
            >
              <span style={{ fontWeight: "bold", color: "#3b82f6" }}>●</span>{" "}
              Solo las solicitudes cerradas pueden descargar la ficha técnica
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
