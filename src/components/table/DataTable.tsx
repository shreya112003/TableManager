'use client';
import React from 'react';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

const DataTable: React.FC = () => {
  const { rows, visibleColumns } = useSelector((state: RootState) => state.data);

  const allColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 0.3 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'age', headerName: 'Age', flex: 0.5 },
    { field: 'role', headerName: 'Role', flex: 0.8 },
  ];

  const columns = allColumns.filter(
    (col) => col.field === 'id' || visibleColumns.includes(col.field)
  );

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 5 } },
        }}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  );
};

export default DataTable;
