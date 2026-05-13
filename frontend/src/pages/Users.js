import React, { useState, useMemo, useCallback } from 'react';
import DataTable from '../components/DataTable';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from '../services/api';
import { Alert, Snackbar } from '@mui/material';
import { useAuth } from '../contexts/Authcontext'; // Import useAuth

const Users = () => {
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const { isAdmin } = useAuth(); // Get isAdmin from auth context

  // Permissions for this page (Users page is admin-only for modifications)
  const canCreateUser = useMemo(() => isAdmin(), [isAdmin]);
  const canEditUser = useMemo(() => isAdmin(), [isAdmin]);
  const canDeleteUser = useMemo(() => isAdmin(), [isAdmin]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'name',
      headerName: 'Name',
      width: 200,
      editable: true
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 250,
      editable: true
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 120,
      editable: true,
      type: 'singleSelect',
      valueOptions: ['admin', 'organizer', 'customer']
    },
    {
      field: 'Phone_number',
      headerName: 'Phone Number',
      width: 160,
      editable: true
    },
    {
      field: 'Address',
      headerName: 'Address',
      width: 220,
      editable: true
    },
    {
      field: 'created_at',
      headerName: 'Created At',
      width: 180,
      valueFormatter: (value) => {
        const dateValue = value && typeof value === 'object' ? value.value : value;
        if (!dateValue) return '';
        const parsed = new Date(dateValue);
        return Number.isNaN(parsed.getTime()) ? String(dateValue) : parsed.toLocaleString();
      },
      editable: false
    }
  ];

  const handleError = useCallback((error) => {
    console.error('API Error:', error);
    let errorMessage = 'An error occurred';

    if (error.response) {
      errorMessage = error.response.data?.Message ||
                    error.response.data?.error ||
                    JSON.stringify(error.response.data);
    } else if (error.request) {
      errorMessage = 'No response received from server';
    } else {
      errorMessage = error.message;
    }

    setError(errorMessage);
    setSnackbarOpen(true);
    return Promise.reject(error);
  }, []);

  const handleCreate = async (user) => {
    try {
      // The payload directly matches what api.js expects (which then matches backend)
      const payload = {
        name: user.name,
        email: user.email,
        role: user.role,
        password: user.password,
        phone_number: user.Phone_number,
        address: user.Address
      };

      console.log('Create Payload:', payload);
      const response = await createUser(payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  const handleUpdate = async (id, user) => {
    try {
      // The payload directly matches what api.js expects (which then matches backend)
      const payload = {
        name: user.name,
        email: user.email,
        role: user.role,
        password: user.password, // Include password if it was changed
        phone_number: user.Phone_number,
        address: user.Address
      };

      console.log('Update Payload:', payload);
      const response = await updateUser(id, payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  // fetchData for DataTable. Users page doesn't have complex initial data dependencies.
  const fetchUsersForTable = useCallback(async () => {
    try {
      const response = await getUsers();
      return response.data || [];
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [handleError]);


  return (
    <div style={{ padding: '20px' }}>
      <h1>Users</h1>
      <DataTable
        columns={columns}
        fetchData={fetchUsersForTable} // Use the custom fetchData function
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={deleteUser}
        entityName="user"
        canCreate={canCreateUser}
        canEdit={canEditUser}
        canDelete={canDeleteUser}
        canModifyRow={() => true}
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

export default Users;
