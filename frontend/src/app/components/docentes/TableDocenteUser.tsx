import { DocenteTableUserProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("nombre", "NOMBRES", 150),
  createColumn("apellido", "APELLIDOS", 150),
  createColumn("dni", "DNI", 130),
  createColumn("grado_academico", "GRADO ACADÉMICO", 180),
  createColumn("telefono", "TELÉFONO", 130),
  createColumn("cumpleanios", "CUMPLEAÑOS", 130),
  createColumn("email", "EMAIL", 200),
  createColumn("contrato", "CONTRATO", 130),
];
export const TableDocentesUser: React.FC<DocenteTableUserProps> = ({
  docentes,
}) => {
  const rows = docentes.map((docente, index) => ({
    id: index + 1,
    nombre: docente.nombre,
    apellido: docente.apellido,
    biografia: docente.biografia,
    dni: docente.dni,
    grado_academico: docente.grado_academico,
    telefono: docente.telefono,
    cumpleanios: docente.cumpleanios,
    email: docente.email,
    contrato: docente.contrato,
    estado: docente.estado,
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getRowClassForDocente = (params: any) => {
    return params.row.estado === 0 ? "active-row" : "inactive-row";
  };

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        getRowClassName={getRowClassForDocente}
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
        pageSizeOptions={[8, 16, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
