// src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import ReviewsRoundedIcon from '@mui/icons-material/ReviewsRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import { useAuth } from '../contexts/Authcontext';

const Navbar = () => {
  const { user, logout, isAdmin, isOrganizer, isAttendee } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Bakery Shop Dashboard
        </Typography>

        {user ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {/* Links visible to Admins */}
            {isAdmin() && (
              <>
                <Button color="inherit" component={Link} to="/users" startIcon={<PeopleAltRoundedIcon />}>Users</Button>
                <Button color="inherit" component={Link} to="/delivery" startIcon={<LocalShippingRoundedIcon />}>Delivery</Button>
              </>
            )}

            {/* Links visible to Admins and Organizers */}
            {(isAdmin() || isOrganizer()) && (
              <>
                <Button color="inherit" component={Link} to="/products" startIcon={<Inventory2RoundedIcon />}>Products</Button>
                <Button color="inherit" component={Link} to="/orders" startIcon={<ReceiptLongRoundedIcon />}>Orders</Button>
                <Button color="inherit" component={Link} to="/reviews" startIcon={<ReviewsRoundedIcon />}>Reviews</Button>
                <Button color="inherit" component={Link} to="/payments" startIcon={<PaymentsRoundedIcon />}>Payments</Button>
              </>
            )}

            {/* Common links for all authenticated users (Home is always visible) */}
            <Button color="inherit" component={Link} to="/" startIcon={<HomeRoundedIcon />}>Home</Button>

            {/* Logout button */}
            <Button color="inherit" onClick={handleLogout} startIcon={<LogoutRoundedIcon />}>Logout</Button>
          </Box>
        ) : (
          <Button color="inherit" component={Link} to="/login" startIcon={<LoginRoundedIcon />}>Login</Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
