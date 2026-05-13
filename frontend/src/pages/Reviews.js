// Reviews.js
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import DataTable from '../components/DataTable';
import {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
  getUsers
} from '../services/api';
import { Alert, Snackbar } from '@mui/material';
import { useAuth } from '../contexts/Authcontext';

const Reviews = () => {
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const { user, isAdmin, isOrganizer, isAttendee } = useAuth();

  // Permissions
  const canCreateReview = useMemo(() => isAdmin() || isOrganizer() || isAttendee(), [isAdmin, isOrganizer, isAttendee]);
  const canEditReview = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);
  const canDeleteReview = useMemo(() => isAdmin() || isOrganizer(), [isAdmin, isOrganizer]);

  const handleError = useCallback((error) => {
    console.error('API Error:', error);
    const errorMessage = error.response?.data?.Message ||
                       error.response?.data?.message ||
                       error.message ||
                       'An error occurred';
    setError(errorMessage);
    setSnackbarOpen(true);
    return Promise.reject(error);
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersRes = await getUsers();
        setUsers(usersRes.data || []);
      } catch (err) {
        handleError(err);
      }
    };
    fetchUsers();
  }, [handleError]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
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
      editable: isAdmin() || isOrganizer()
    },
    { field: 'rate', headerName: 'Rate', width: 100, editable: true },
    { field: 'text', headerName: 'Review', width: 300, editable: true },
  ];

  const handleCreate = async (review) => {
    try {
      const payload = {
        user_id: Number(review.user_id) || (user ? user.id : undefined),
        rate: Number(review.rate),
        text: review.text
      };
      const response = await createReview(payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  const handleUpdate = async (id, review) => {
    try {
      const payload = {
        user_id: Number(review.user_id),
        rate: Number(review.rate),
        text: review.text
      };
      const response = await updateReview(id, payload);
      return response.data;
    } catch (error) {
      return handleError(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReview(id);
      return true; // Return success status
    } catch (error) {
      handleError(error);
      return false; // Return failure status
    }
  };

  const fetchReviewsForTable = useCallback(async () => {
    try {
      const response = await getReviews();
      return response.data || [];
    } catch (err) {
      handleError(err);
      return [];
    }
  }, [handleError]);

  const canModifyRow = useCallback((row) => {
    if (isAdmin()) return true;
    if (isOrganizer() && user) {
      return row.user_id === user.id;
    }
    return false;
  }, [isAdmin, isOrganizer, user]);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Reviews</h1>
      <DataTable
        columns={columns}
        fetchData={fetchReviewsForTable}
        createData={handleCreate}
        updateData={handleUpdate}
        deleteData={handleDelete}
        entityName="review"
        canCreate={canCreateReview}
        canEdit={canEditReview}
        canDelete={canDeleteReview}
        canModifyRow={canModifyRow}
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

export default Reviews;