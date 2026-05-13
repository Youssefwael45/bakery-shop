// DataTable.js
import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, IconButton } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import FormModal from './FormModal';

const DataTable = ({
  columns,
  fetchData,
  createData,
  updateData,
  deleteData,
  entityName = 'item',
  canCreate = true,
  canEdit = true,
  canDelete = true,
  canModifyRow = () => true,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    loadData();
  }, [fetchData]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchData();
      setRows(data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this ${entityName}?`)) {
      return;
    }
    try {
      const success = await deleteData(id);
      if (success !== false) { // Only refresh if delete was successful
        await loadData();
      }
    } catch (error) {
      console.error('Error deleting data:', error);
      setFormError(error.response?.data?.Message || error.message || 'Failed to delete');
    }
  };

  const actionColumn = {
    field: 'actions',
    headerName: 'Actions',
    width: 150,
    renderCell: (params) => (
      <>
        {canEdit && canModifyRow(params.row) && (
          <IconButton onClick={() => {
            setSelectedRow(params.row);
            setOpen(true);
          }}>
            <Edit />
          </IconButton>
        )}
        {canDelete && canModifyRow(params.row) && (
          <IconButton onClick={() => handleDelete(params.row.id)}>
            <Delete />
          </IconButton>
        )}
      </>
    ),
  };

  const handleSubmit = async (values) => {
    try {
      setFormError(null);

      if (selectedRow) {
        await updateData(selectedRow.id, values);
      } else {
        await createData(values);
      }

      await loadData();
      setOpen(false);
    } catch (error) {
      setFormError(error.response?.data?.Message || error.message || 'Failed to save data');
      console.error('Error saving data:', error);
    }
  };

  return (
    <div style={{ height: 600, width: '100%' }}>
      {canCreate && (
        <Button
          variant="contained"
          onClick={() => {
            setSelectedRow(null);
            setOpen(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New {entityName}
        </Button>
      )}

      {formError && (
        <div style={{ color: 'red', marginBottom: '16px' }}>
          {formError}
        </div>
      )}

      <DataGrid
        rows={rows}
        columns={[...columns, actionColumn]}
        pageSize={10}
        loading={loading}
        checkboxSelection
        disableSelectionOnClick
      />

      <FormModal
        open={open}
        handleClose={() => setOpen(false)}
        columns={columns}
        initialValues={selectedRow || {}}
        onSubmit={handleSubmit}
        error={formError}
        isEdit={!!selectedRow}
        entityName={entityName}
        isReadOnly={!canEdit || (selectedRow && !canModifyRow(selectedRow))}
      />
    </div>
  );
};

export default DataTable;