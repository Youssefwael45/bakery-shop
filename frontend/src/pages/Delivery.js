import React, { useState, useMemo, useCallback, useEffect } from 'react';
import DataTable from '../components/DataTable';
import {
  getDelivery,
  createDelivery,
  updateDelivery,
  deleteDelivery,
  getOrders
} from '../services/api';
import { Alert, Snackbar } from '@mui/material';
import { useAuth } from '../contexts/Authcontext'; // Import useAuth

const Categories = () => {
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const { isAdmin } = useAuth(); // Get isAdmin from auth context

  // Permissions for this page (Categories page is admin-only for modifications)
  const canCreateCategory = useMemo(() => isAdmin(), [isAdmin]);
  const canEditCategory = useMemo(() => isAdmin(), [isAdmin]);
  const canDeleteCategory = useMemo(() => isAdmin(), [isAdmin]);

  const handleError = useCallback((error) => {
    console.error('API Error:', error);
    const errorMessage = error.response?.data?.Message ||
                       error.message ||
                       'An error occurred';
    setError(errorMessage);
    setSnackbarOpen(true);
    return Promise.reject(error);
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getOrders();
        setOrders(res.data || []);
      } catch (err) {
        handleError(err);
      }
    };
    fetchOrders();
  }, [handleError]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'address',
      headerName: 'Address',
      width: 220,
      editable: true
    },
    { field: 'status', headerName: 'Status', width: 140, editable: true },
    { field: 'tracking_number', headerName: 'Tracking Number', width: 180, editable: true },
    { field: 'estimated_date', headerName: 'Estimated Date', width: 160, editable: true },
    { field: 'actual_date', headerName: 'Actual Date', width: 160, editable: true },
    { field: 'arrival_time', headerName: 'Arrival Time', width: 140, editable: true },
    {
      field: 'orders_id',
      headerName: 'Order ID',
      width: 210,
      editable: true,
      type: 'singleSelect',
      valueOptions: orders.map((o) => ({
        value: o.id,
        label: `${o.id} - ${o.status || 'order'}`
      })),
      valueFormatter: (value) => {
        const raw = value && typeof value === 'object' ? value.value : value;
        const selected = orders.find((o) => Number(o.id) === Number(raw));
        return selected ? `${selected.id} - ${selected.status || 'order'}` : raw || '';
      }
    },
  ];

  const handleCreate = async (category) => {
    try {
      // Transform data to match backend expectations
      const payload = {
        address: category.address,
        status: category.status,
        tracking_number: category.tracking_number,
        estimated_date: category.estimated_date,
        actual_date: category.actual_date,
        arrival_time: category.arrival_time,
        orders_id: Number(category.orders_id)
      };
      const response = await createDelivery(payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  const handleUpdate = async (id, category) => {
    try {
      // Transform data to match backend expectations
      const payload = {
        address: category.address,
        status: category.status,
        tracking_number: category.tracking_number,
        estimated_date: category.estimated_date,
        actual_date: category.actual_date,
        arrival_time: category.arrival_time,
        orders_id: Number(category.orders_id)
      };
      const response = await updateDelivery(id, payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  // fetchData for DataTable. Categories page doesn't have complex initial data dependencies.
  const fetchCategoriesForTable = useCallback(async () => {
    try {
      const response = await getDelivery();
      return response.data || [];
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [handleError]);


  return (
    <div style={{ padding: '20px' }}>
      <h1>Delivery</h1>
      <DataTable
        columns={columns}
        fetchData={fetchCategoriesForTable} // Use the custom fetchData function
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={deleteDelivery}
        entityName="delivery"
        canCreate={canCreateCategory}
        canEdit={canEditCategory}
        canDelete={canDeleteCategory}
        canModifyRow={() => true} // For categories, admins can modify any row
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

export default Categories;
