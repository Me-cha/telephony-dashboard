import React, { useState } from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { styled, TablePagination } from "@mui/material";

const CustomTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: "10px",
  border: `1px solid ${theme.palette.background.black_shade_secondary}`,
  marginTop: theme.spacing(2),
}));

const CustomTableRow = styled(TableRow)(({ theme }) => ({
  "&:hover": {
    backgroundColor: theme.palette.background.paper,
  },
}));

const NoDataFoundBox = styled(Box)(({ theme, height }) => ({
  padding: theme.spacing(2),
  height: height || 100,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: `3px dotted  rgb(105, 105, 105)`,
  borderRadius: "10px",
}));

const CollapsibleTable = ({
  columns,
  rows,
  nestedColumns,
  nestedRowKey,
  nestedTableHeader,
}) => {
  const [openRowIndex, setOpenRowIndex] = useState(null);

  const handleRowClick = (index) => {
    setOpenRowIndex(openRowIndex === index ? null : index);
  };

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5); // Initial display of 5 rows

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const slicedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return rows && rows.length > 0 ? (
    <CustomTableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell />
            {columns.map((col) => (
              <TableCell
                key={col.key}
                align={col.align || "left"}
                sx={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {slicedRows.map((row, index) => (
            <React.Fragment key={index}>
              <CustomTableRow onClick={() => handleRowClick(index)} hover>
                <TableCell>
                  <IconButton
                    aria-label="expand row"
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRowClick(index);
                    }}
                  >
                    {openRowIndex === index ? (
                      <KeyboardArrowUpIcon />
                    ) : (
                      <KeyboardArrowDownIcon />
                    )}
                  </IconButton>
                </TableCell>
                {columns.map((col) => (
                  <TableCell key={col.key} align={col.align || "left"}>
                    {col.render ? col.render(row) : row[col.key]}
                  </TableCell>
                ))}
              </CustomTableRow>
              <CustomTableRow>
                <TableCell
                  style={{ paddingBottom: 0, paddingTop: 0 }}
                  colSpan={columns.length + 1}
                >
                  <Collapse
                    in={openRowIndex === index}
                    timeout="auto"
                    unmountOnExit
                  >
                    <Box sx={{ marginY: 3 }}>
                      {nestedTableHeader && (
                        <Typography variant="h6" my={2} gutterBottom>
                          {nestedTableHeader}
                        </Typography>
                      )}
                      {row[nestedRowKey] && row[nestedRowKey].length > 0 ? (
                        <CustomTableContainer component={Paper}>
                          <Table size="medium">
                            <TableHead>
                              <TableRow>
                                {nestedColumns.map((col) => (
                                  <TableCell
                                    key={col.key}
                                    align={col.align || "left"}
                                    sx={{
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {col.label}
                                  </TableCell>
                                ))}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {row[nestedRowKey].map((subRow, subIndex) => (
                                <TableRow key={subIndex}>
                                  {nestedColumns.map((col) => (
                                    <TableCell
                                      key={col.key}
                                      align={col.align || "left"}
                                    >
                                      {col.render
                                        ? col.render(subRow)
                                        : subRow[col.key]}
                                    </TableCell>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </CustomTableContainer>
                      ) : (
                        <NoDataFoundBox>
                          <Typography>No data found</Typography>
                        </NoDataFoundBox>
                      )}
                    </Box>
                  </Collapse>
                </TableCell>
              </CustomTableRow>
            </React.Fragment>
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

CollapsibleTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      align: PropTypes.string,
    })
  ).isRequired,
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      details: PropTypes.node,
      data: PropTypes.array,
    })
  ).isRequired,
};

export default CollapsibleTable;
