import React from 'react';
import {
  Modal,
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Alert
} from '@mui/material';
import { getUsers } from '../services/api';
import { useAuth } from '../contexts/Authcontext';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2
};

const FormModal = ({
  open,
  handleClose,
  columns,
  initialValues,
  onSubmit,
  error,
  isEdit,
  entityName,
  isReadOnly = false
}) => {
  const [values, setValues] = React.useState({
    id: '',
    name: '',
    email: '',
    role: '',
    password: '',
    ...initialValues
  });
  const [passwordChanged, setPasswordChanged] = React.useState(false);
  const [formError, setFormError] = React.useState(null);
  const [users, setUsers] = React.useState([]);
  const { user, isAttendee } = useAuth();

  React.useEffect(() => {
    setValues({
      id: isEdit ? initialValues.id : '',
      name: initialValues.name || '',
      email: initialValues.email || '',
      role: initialValues.role || '',
      password: '',
      user_id: isEdit ? initialValues.user_id : (isAttendee() && user ? user.id : ''),
      ...initialValues
    });
    setPasswordChanged(false);
    setFormError(null);

    if (entityName === 'review') {
      const fetchData = async () => {
        try {
          const usersRes = await getUsers();
          setUsers(usersRes.data || []);
        } catch (err) {
          setFormError('Failed to load users.');
        }
      };
      fetchData();
    }
  }, [initialValues, isEdit, entityName, isAttendee, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'password') {
      setPasswordChanged(true);
    }

    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);

    if (isReadOnly) {
      return;
    }

    const requiredFields = columns.filter(col => col.field !== 'id' && col.field !== 'created_at' && col.field !== 'actions' && col.field !== 'password');
    const missing = requiredFields.some(col => !values[col.field]);

    if (missing) {
      setFormError('All fields marked as required must be filled.');
      return;
    }

    if (entityName === 'user') {
      if (!isEdit && (!values.password || values.password.length < 6)) {
        setFormError('Password must be at least 6 characters for new users.');
        return;
      }
      if (isEdit && passwordChanged && values.password && values.password.length < 6) {
        setFormError('New password must be at least 6 characters.');
        return;
      }
    }

    if (entityName === 'review') {
      if (!values.user_id || isNaN(values.user_id)) {
        setFormError('User ID is required and must be a valid number.');
        return;
      }
      if (!values.rate || isNaN(values.rate)) {
        setFormError('Rate is required and must be a valid number.');
        return;
      }
      if (!values.text) {
        setFormError('Review text is required.');
        return;
      }
    }

    const dataToSend = { ...values };
    if (!isEdit) {
      delete dataToSend.id;
    }
    if (entityName === 'user') {
      if (isEdit && !passwordChanged) {
        delete dataToSend.password;
      }
    }

    console.log('Submitting:', dataToSend);
    onSubmit(dataToSend);
  };

  const renderField = (col) => {
    if (col.field === 'id' && !isReadOnly) {
      return null;
    }
    if (col.field === 'created_at' || col.field === 'actions') {
      return null;
    }
    if (col.field === 'password' && entityName === 'user') {
      return (
        <TextField
          key="password-field"
          label={isEdit ? 'New Password (leave blank to keep current)' : 'Password'}
          name="password"
          id="password"
          value={values.password || ''}
          onChange={handleChange}
          fullWidth
          margin="normal"
          type="password"
          required={!isEdit && !isReadOnly}
          disabled={isReadOnly}
        />
      );
    }
    if (col.field.includes('password')) {
      return null;
    }

    if (col.field === 'user_id' && entityName === 'review') {
      return (
        <FormControl fullWidth margin="normal" key={col.field} disabled={isReadOnly || (entityName === 'review' && isAttendee() && user)}>
          <InputLabel id={`${col.field}-label`}>{col.headerName}</InputLabel>
          <Select
            labelId={`${col.field}-label`}
            name={col.field}
            id={col.field}
            value={values[col.field] || ''}
            onChange={handleChange}
            label={col.headerName}
            required={!isReadOnly}
          >
            {users.map(user => (
              <MenuItem key={user.id} value={user.id}>
                {user.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );
    }

    if (col.type === 'singleSelect' && col.valueOptions) {
      return (
        <FormControl fullWidth margin="normal" key={col.field} disabled={isReadOnly}>
          <InputLabel id={`${col.field}-label`}>{col.headerName}</InputLabel>
          <Select
            labelId={`${col.field}-label`}
            name={col.field}
            id={col.field}
            value={values[col.field] || ''}
            onChange={handleChange}
            label={col.headerName}
            required={!isReadOnly}
          >
            {col.valueOptions.map(option => (
              <MenuItem key={option.value || option} value={option.value || option}>
                {(option.label || option).charAt(0).toUpperCase() + (option.label || option).slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );
    }

    if (col.renderEditInput) {
      return (
        <TextField
          key={col.field}
          label={col.headerName}
          name={col.field}
          id={col.field}
          value={values[col.field] || ''}
          onChange={handleChange}
          fullWidth
          margin="normal"
          disabled={isReadOnly}
          required={!isReadOnly}
        />
      );
    }

    return (
      <TextField
        key={col.field}
        label={col.headerName}
        name={col.field}
        id={col.field}
        value={values[col.field] || ''}
        onChange={handleChange}
        fullWidth
        margin="normal"
        disabled={isReadOnly}
        required={!isReadOnly && col.field !== 'id'}
      />
    );
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2" mb={2}>
          {isEdit ? `Edit ${entityName}` : `Create New ${entityName}`}
        </Typography>

        {(error || formError) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error || formError}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          {columns
            .filter(col => col.field !== 'actions' && col.field !== 'password')
            .map(renderField)}

          {entityName === 'user' && !isReadOnly && (
            <TextField
              key="password-field"
              label={isEdit ? 'New Password (leave blank to keep current)' : 'Password'}
              name="password"
              id="password-field"
              value={values.password || ''}
              onChange={handleChange}
              fullWidth
              margin="normal"
              type="password"
              required={!isEdit}
            />
          )}

          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            <Button variant="outlined" onClick={handleClose}>
              Cancel
            </Button>
            {!isReadOnly && (
              <Button type="submit" variant="contained" color="primary">
                {isEdit ? 'Update' : 'Create'}
              </Button>
            )}
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default FormModal;