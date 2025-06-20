import React from "react";
import { styled } from "@mui/material/styles";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Typography,
  Box,
} from "@mui/material";

const CustomTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: "10px",
  border: `1px solid ${theme.palette.background.black_shade_secondary}`,
  marginTop: theme.spacing(3),
  overflowX: "auto",
}));

const NoDataFoundBox = styled(Box)(({ theme, height }) => ({
  padding: theme.spacing(2),
  height: height || 100,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: `3px dotted  rgb(105, 105, 105)`,
  borderRadius: "10px",
  marginTop: theme.spacing(3),
}));

const CustomTable = ({
  columns,
  rows,
  onRowClick,
  disableRowClick = false,
  rowStyle = () => ({}),
}) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5); // Initial display of 5 rows

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const slicedRows = rows?.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return rows && rows.length > 0 ? (
    <CustomTableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="custom table">
        <TableHead>
          <TableRow>
            {columns.map(
              (column) =>
                column?.showKey !== false && (
                  <TableCell
                    key={column.key}
                    align={column.align || "left"}
                    sx={{
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {column.label}
                  </TableCell>
                )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {slicedRows.map((row, index) => (
            <TableRow
              key={row.id || index}
              onClick={() => {
                if (!disableRowClick) onRowClick(row);
              }}
              sx={{
                cursor: disableRowClick ? "default" : "pointer",
                "&:hover": disableRowClick
                  ? "none"
                  : { backgroundColor: "rgba(0, 173, 181, 0.1)" },
                ...rowStyle(row),
              }}
            >
              {columns.map(
                (column) =>
                  column?.showKey !== false && (
                    <TableCell
                      key={column.key}
                      align={column.align || "left"}
                      onClick={(e) => {
                        if (column.onCellClick) {
                          e.stopPropagation(); // Only stop propagation if `onCellClick` exists
                          column.onCellClick(row);
                        }
                      }}
                    >
                      {column.render
                        ? column.render(row)
                        : row[column.key] || "-"}
                    </TableCell>
                  )
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 100]} // Include 5 as an option
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </CustomTableContainer>
  ) : (
    <NoDataFoundBox height={200}>
      <Typography>No data found</Typography>
    </NoDataFoundBox>
  );
};

export default CustomTable;
