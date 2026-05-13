import React, { useState, useCallback, useMemo, useEffect } from 'react';
import DataTable from '../components/DataTable';
import {
  getOrders,
  createOrder,
  updateOrder,
  deleteOrder,
  getUsers,
  getProducts
} from '../services/api';
import { Alert, Snackbar } from '@mui/material';
import { useAuth } from '../contexts/Authcontext';

const Registrations = () => {
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const { isAdmin, isOrganizer, isAttendee } = useAuth();

  const handleError = useCallback((err) => {
    console.error('API Error:', err);
    const errorMessage = err.response?.data?.Message ||
                         err.response?.data?.error ||
                         err.message ||
                         'An error occurred';
    setError(errorMessage);
    setSnackbarOpen(true);
    return Promise.reject(err);
  }, []);

  const canCreateRegistration = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canEditRegistration = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canDeleteRegistration = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  const canModifyRegistrationRow = useCallback(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  useEffect(() => {
    const fetchLookups = async () => {
      try {
        const [usersRes, productsRes] = await Promise.all([getUsers(), getProducts()]);
        setUsers(usersRes.data || []);
        setProducts(productsRes.data || []);
      } catch (err) {
        handleError(err);
      }
    };
    fetchLookups();
  }, [handleError]);

  // Custom fetchData function for DataTable
  const fetchRegistrationsForTable = useCallback(async () => {
    try {
      const response = await getOrders();
      let allOrders = response.data || [];
      if (isAttendee()) {
        allOrders = [];
      }
      return allOrders;
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [isAttendee, handleError]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'users_id',
      headerName: 'User ID',
      width: 220,
      type: 'singleSelect',
      valueOptions: users.map((u) => ({
        value: u.id,
        label: `${u.id} - ${u.name}`
      })),
      valueFormatter: (value) => {
        const raw = value && typeof value === 'object' ? value.value : value;
        const selected = users.find((u) => Number(u.id) === Number(raw));
        return selected ? `${selected.id} - ${selected.name}` : raw || '';
      },
      editable: isAdmin() || isOrganizer(),
    },
    {
      field: 'products_id',
      headerName: 'Product ID',
      width: 220,
      type: 'singleSelect',
      valueOptions: products.map((p) => ({
        value: p.id,
        label: `${p.id} - ${p.name}`
      })),
      valueFormatter: (value) => {
        const raw = value && typeof value === 'object' ? value.value : value;
        const selected = products.find((p) => Number(p.id) === Number(raw));
        return selected ? `${selected.id} - ${selected.name}` : raw || '';
      },
      editable: isAdmin() || isOrganizer(),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      editable: true
    },
    {
      field: 'total_amount',
      headerName: 'Total Amount',
      width: 150,
      editable: true
    },
    {
      field: 'date',
      headerName: 'Order Date',
      width: 180,
      editable: false
    },
  ];

  const handleCreate = async (registration) => {
    try {
      const payload = {
        users_id: Number(registration.users_id ?? registration.user_id),
        products_id: Number(registration.products_id),
        status: registration.status,
        total_amount: Number(registration.total_amount),
        date: registration.date
      };
      if (!payload.users_id || isNaN(payload.users_id)) {
        throw new Error("User ID is required and must be a valid number.");
      }
      if (!payload.products_id || isNaN(payload.products_id)) {
        throw new Error("Product ID is required and must be a valid number.");
      }
      const response = await createOrder(payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  const handleUpdate = async (id, registration) => {
    try {
      const payload = {
        users_id: Number(registration.users_id ?? registration.user_id),
        products_id: Number(registration.products_id),
        status: registration.status,
        total_amount: Number(registration.total_amount),
        date: registration.date
      };
      if (!payload.users_id || isNaN(payload.users_id)) {
        throw new Error("User ID is required and must be a valid number.");
      }
      if (!payload.products_id || isNaN(payload.products_id)) {
        throw new Error("Product ID is required and must be a valid number.");
      }
      const response = await updateOrder(id, payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Orders</h1>
      <DataTable
        columns={columns}
        fetchData={fetchRegistrationsForTable}
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={deleteOrder}
        entityName="order"
        canCreate={canCreateRegistration}
        canEdit={canEditRegistration}
        canDelete={canDeleteRegistration}
        canModifyRow={canModifyRegistrationRow}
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

export default Registrations;
