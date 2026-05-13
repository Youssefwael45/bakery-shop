import React, { useState, useCallback, useMemo, useEffect } from 'react';
import DataTable from '../components/DataTable';
import {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment,
  getUsers,
  getOrders
} from '../services/api';
import { Alert, Snackbar } from '@mui/material';
import { useAuth } from '../contexts/Authcontext';

const Tickets = () => {
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const { isAdmin, isOrganizer, isAttendee } = useAuth();

  const canCreateTicket = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canEditTicket = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canDeleteTicket = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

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

  const canModifyTicketRow = useCallback(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  useEffect(() => {
    const fetchLookups = async () => {
      try {
        const [usersRes, ordersRes] = await Promise.all([getUsers(), getOrders()]);
        setUsers(usersRes.data || []);
        setOrders(ordersRes.data || []);
      } catch (err) {
        handleError(err);
      }
    };
    fetchLookups();
  }, [handleError]);

  const fetchTicketsForTable = useCallback(async () => {
    try {
      const response = await getPayments();
      let allPayments = response.data || [];
      if (isAttendee()) {
        allPayments = [];
      }
      return allPayments;
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [isAttendee, handleError]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'orders_id',
      headerName: 'Order ID',
      width: 200,
      type: 'singleSelect',
      valueOptions: orders.map((o) => ({
        value: o.id,
        label: `${o.id} - ${o.status || 'order'}`
      })),
      valueFormatter: (value) => {
        const raw = value && typeof value === 'object' ? value.value : value;
        const selected = orders.find((o) => Number(o.id) === Number(raw));
        return selected ? `${selected.id} - ${selected.status || 'order'}` : raw || '';
      },
      editable: true
    },
    {
      field: 'user_id',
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
      editable: true
    },
    {
      field: 'payment_method',
      headerName: 'Method',
      width: 180,
      editable: true
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 130,
      editable: true
    },
    {
      field: 'payment_date',
      headerName: 'Payment Date',
      width: 180,
      editable: true
    },
  ];

  const handleCreate = async (ticket) => {
    try {
      const payload = {
        orders_id: Number(ticket.orders_id),
        user_id: Number(ticket.user_id),
        payment_method: ticket.payment_method,
        amount: Number(ticket.amount),
        payment_date: ticket.payment_date
      };
      if (!payload.orders_id || isNaN(payload.orders_id)) {
        throw new Error("Order ID is required and must be a valid number.");
      }
      if (!payload.user_id || isNaN(payload.user_id)) {
        throw new Error("User ID is required and must be a valid number.");
      }
      if (!payload.payment_method) {
        throw new Error("Payment method is required.");
      }
      if (!payload.amount || isNaN(payload.amount)) {
        throw new Error("Amount is required and must be a valid number.");
      }
      const response = await createPayment(payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  const handleUpdate = async (id, ticket) => {
    try {
      const payload = {
        orders_id: Number(ticket.orders_id),
        user_id: Number(ticket.user_id),
        payment_method: ticket.payment_method,
        amount: Number(ticket.amount),
        payment_date: ticket.payment_date
      };
      if (!payload.orders_id || isNaN(payload.orders_id)) {
        throw new Error("Order ID is required and must be a valid number.");
      }
      if (!payload.user_id || isNaN(payload.user_id)) {
        throw new Error("User ID is required and must be a valid number.");
      }
      if (!payload.payment_method) {
        throw new Error("Payment method is required.");
      }
      if (!payload.amount || isNaN(payload.amount)) {
        throw new Error("Amount is required and must be a valid number.");
      }
      const response = await updatePayment(id, payload);
      return response.data;
    } catch (err) {
      return handleError(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePayment(id);
    } catch (err) {
      return handleError(err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Payments</h1>
      <DataTable
        columns={columns}
        fetchData={fetchTicketsForTable}
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={handleDelete}
        entityName="payment"
        canCreate={canCreateTicket}
        canEdit={canEditTicket}
        canDelete={canDeleteTicket}
        canModifyRow={canModifyTicketRow}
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

export default Tickets;