import React from "react";
import {
  DataGrid,
  GridToolbarFilterButton,
  GridToolbarContainer,
  GridToolbarColumnsButton,
} from "@mui/x-data-grid";
import { Box } from "@mui/material";

const CustomToolbar = () => (
  <GridToolbarContainer>
    <GridToolbarColumnsButton />
    <GridToolbarFilterButton />
  </GridToolbarContainer>
);

const CustomDataGrid = ({
  columns,
  rows,
  onRowClick,
  enableRowClick,
  rowId,
  CustomSortingModel,
  onCellClick,
}) => {
  const [paginationModel, setPaginationModel] = React.useState({
    pageSize: 25,
    page: 0,
  });

  const [filterModel, setFilterModel] = React.useState({
    items: [],
  });

  // Dynamically set filterable based on visibility
  const formattedColumns = columns.map((col) => ({
    field: col.key,
    headerName: col.header,
    flex: 1,
    hide: col.hide || false,
    filterable: !col.hide,
    renderCell: col.renderCell,
  }));

  return (
    <Box sx={{ height: 400, width: "100%", overflowX: "scroll" }}>
      {rows?.length > 0 ? (
        <DataGrid
          rows={rows}
          columns={formattedColumns}
          sx={{ minWidth: 900, flexShrink: "0", scrollbarWidth: "none" }}
          slots={{
            toolbar: CustomToolbar,
          }}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          filterModel={filterModel}
          onFilterModelChange={(newFilterModel) =>
            setFilterModel(newFilterModel)
          }
          onCellClick={onCellClick}
          pageSizeOptions={[25, 50, { value: -1, label: "All" }]}
          disableColumnResize={true}
          getRowId={rowId || ((row, index) => index)}
          onRowClick={(row) => {
            if (!enableRowClick || enableRowClick(row.row)) {
              onRowClick(row.row);
            }
          }}
          initialState={{
            sorting: {
              sortModel: CustomSortingModel ? [CustomSortingModel] : [],
            },
          }}
        />
      ) : null}
    </Box>
  );
};

export default CustomDataGrid;
