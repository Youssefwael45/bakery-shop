import React from 'react';
import { useAuth } from '../contexts/Authcontext';
import { Box, Typography, Card, CardContent } from '@mui/material'; // Removed Grid import

const Home = () => {
  const { user, isAdmin, iscustomer } = useAuth();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Welcome, {user?.name}
      </Typography>

      {/* Using Box with flexbox for responsive grid layout */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap', // Allow items to wrap to the next line
          gap: 3, // Spacing between cards
          '& > *': { // Apply styles to direct children (the cards)
            flexGrow: 1, // Allow cards to grow
            flexBasis: { xs: '100%', md: 'calc(50% - 12px)' }, // Responsive width: 100% on small, approx 50% on medium+
            maxWidth: { xs: '100%', md: 'calc(50% - 12px)' }, // Max width to prevent stretching
          },
        }}
      >
        {isAdmin() && (
          <Card>
            <CardContent>
              <Typography variant="h6">Admin Dashboard</Typography>
              <Typography>
                You have full access to manage users, products, and all system data.
              </Typography>
            </CardContent>
          </Card>
        )}

        {iscustomer() && (
          <Card>
            <CardContent>
              <Typography variant="h6">customer Dashboard</Typography>
              <Typography>
                View products you're registered for and manage your orders.
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>
    </Box>
  );
};

export default Home;
