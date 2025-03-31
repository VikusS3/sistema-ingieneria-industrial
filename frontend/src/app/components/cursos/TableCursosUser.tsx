// CursosTable.tsx
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { CursosTableUserProps } from "@/src/app/types/Curso";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("id", "ID", 70),
  createColumn("id_programa", "Programa", 150),
  createColumn("nombre", "Nombre", 150),
  createColumn("ciclo", "Ciclo", 150),
  createColumn("seccion", "Sección", 150),
  createColumn("creditaje", "Creditaje", 150),
  createColumn("id_delegado", "Delegado", 150),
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
