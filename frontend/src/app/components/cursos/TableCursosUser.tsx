// CursosTable.tsx
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { CursosTableUserProps } from "@/src/app/types";

const columns: GridColDef[] = [
  { field: "id_programa", headerName: "PROGRAMA", width: 250 },
  { field: "nombre", headerName: "CURSO", width: 250 },
  { field: "ciclo", headerName: "CICLO", width: 110 },
  { field: "seccion", headerName: "SECCIÓN", width: 110 },
  { field: "creditaje", headerName: "CRÉDITOS", width: 130 },
  { field: "id_delegado", headerName: "DELEGADO", width: 120 },
];

const CursosTableUser: React.FC<CursosTableUserProps> = ({ cursos }) => {
  const rows = cursos.map((curso) => ({
    id: curso.id_curso,
    id_programa: curso.programa.nombre,
    nombre: curso.nombre,
    ciclo: curso.ciclo,
    seccion: curso.seccion,
    creditaje: curso.creditaje,
    id_delegado: curso.delegado.nombre,
  }));
  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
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

export default CursosTableUser;
