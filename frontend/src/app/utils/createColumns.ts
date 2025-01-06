/* eslint-disable @typescript-eslint/no-explicit-any */
import { GridColDef } from "@mui/x-data-grid";
export const createColumn = (
  field: string,
  headerName: string,
  width: number,
  renderCell?: (params: any) => JSX.Element
): GridColDef => ({
  field,
  headerName: headerName.toUpperCase(),
  width,
  ...(renderCell && { renderCell }),
});
