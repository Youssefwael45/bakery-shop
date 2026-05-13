import React, { useEffect, useState, useCallback, useMemo } from 'react';
import DataTable from '../components/DataTable';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';
import { useAuth } from '../contexts/Authcontext'; // Import useAuth
import { Alert, Snackbar } from '@mui/material'; // Import Snackbar and Alert

const Events = () => {
  const [error, setError] = useState(null); // State for error messages
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar visibility
  const { isAdmin, isOrganizer } = useAuth(); // Get user and role functions

  // Permissions for this page, memoized
  const canCreateEvent = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canEditEvent = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canDeleteEvent = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  // handleError function is declared here, before it's used in useEffect
  const handleError = useCallback((err) => {
    console.error('API Error:', err);
    const errorMessage = err.response?.data?.Message ||
                         err.response?.data?.message ||
                         err.message ||
                         'An error occurred';
    setError(errorMessage);
    setSnackbarOpen(true);
    return Promise.reject(err);
  }, []);

  const canModifyEventRow = useCallback(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  // Custom fetchData function for DataTable that waits for initial data
  const fetchEventsForTable = useCallback(async () => {
    try {
      const response = await getProducts();
      return response.data || [];
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [handleError]);


  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Name', width: 220, editable: true },
    { field: 'category', headerName: 'Category', width: 220, editable: true },
    { field: 'price', headerName: 'Price', width: 150, editable: true }
  ];

  const handleCreate = async (event) => {
    try {
      // Payload directly matches api.js (which then matches backend)
      const payload = {
        name: event.name,
        category: event.category,
        price: event.price
      };
      const response = await createProduct(payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  const handleUpdate = async (id, event) => {
    try {
      // Payload directly matches api.js (which then matches backend)
      const payload = {
        name: event.name,
        category: event.category,
        price: event.price
      };
      const response = await updateProduct(id, payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Products</h1>
      <DataTable
        columns={columns}
        fetchData={fetchEventsForTable} // Use the custom fetchData function
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={deleteProduct}
        entityName="product"
        canCreate={canCreateEvent}
        canEdit={canEditEvent}
        canDelete={canDeleteEvent}
        canModifyRow={canModifyEventRow} // Pass the row-specific modification logic
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          severity="error"
          onClose={() => setSnackbarOpen(false)}
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Events;
