import { Download, Pencil, Trash2 } from "lucide-react";
import { MesaDeAyudaTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableMesaAyuda: React.FC<MesaDeAyudaTableProps> = ({
  mesaDeAyuda,
  onMesaDeAyudaChange,
  handleDelete,
  handleDownloadFichaTecnica,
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

    {
      field: "actions",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => (
        <div className="flex space-x-2 justify-center items-center">
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            onClick={() => onMesaDeAyudaChange(params.row.id)}
          >
            <Pencil size={20} />
          </button>
          <button
            className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
            onClick={() => handleDelete(params.row.id)}
          >
            <Trash2 size={20} />
          </button>
          {params.row.estado === "cerrado" && (
            <button className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600">
              <Download
                size={20}
                onClick={() =>
                  handleDownloadFichaTecnica(params.row.nombres_apellidos)
                }
              />
            </button>
          )}
        </div>
      ),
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
