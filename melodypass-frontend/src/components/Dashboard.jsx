import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Paper, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CircularProgress, 
  Box,
  Alert
} from '@mui/material';
import { 
  People, 
  CheckCircle, 
  AttachMoney, 
  TrendingUp 
} from '@mui/icons-material';
import { ticketAPI } from '../services/api';
// Import Recharts components
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];
  
  // Chart data preparation functions
  const prepareTicketTypeData = (ticketTypeStats) => {
    return ticketTypeStats.map(stat => ({
      name: stat.ticketType,
      total: stat.total,
      checkedIn: stat.checkedIn,
      percentage: stat.percentage
    }));
  };
  
  const prepareCheckInData = (totalTickets, totalCheckedIn) => {
    return [
      { name: 'Checked In', value: totalCheckedIn },
      { name: 'Not Checked In', value: totalTickets - totalCheckedIn }
    ];
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await ticketAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" className="py-8 flex justify-center items-center">
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" className="py-8">
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  // Prepare data for charts
  const ticketTypeData = stats.ticketTypeStats ? prepareTicketTypeData(stats.ticketTypeStats) : [];
  const checkInData = prepareCheckInData(stats.totalTickets, stats.totalCheckedIn);

  return (
    <Container maxWidth="lg" className="py-8">
      <Typography variant="h4" gutterBottom align="center" color="primary">
        Event Dashboard
      </Typography>
      
      {/* Use CSS-based layout instead of Grid props */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3 }}>
        {/* Total Tickets Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <People className="text-blue-500 mr-2" />
              <Typography variant="h5" component="div">
                {stats.totalTickets}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Total Tickets
            </Typography>
          </CardContent>
        </Card>
        
        {/* Checked In Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <CheckCircle className="text-green-500 mr-2" />
              <Typography variant="h5" component="div">
                {stats.totalCheckedIn}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Checked In
            </Typography>
          </CardContent>
        </Card>
        
        {/* Total Revenue Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <AttachMoney className="text-purple-500 mr-2" />
              <Typography variant="h5" component="div">
                ${stats.totalRevenue.toFixed(2)}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Total Revenue
            </Typography>
          </CardContent>
        </Card>
        
        {/* Check-in Rate Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <TrendingUp className="text-orange-500 mr-2" />
              <Typography variant="h5" component="div">
                {stats.totalTickets > 0 
                  ? `${Math.round((stats.totalCheckedIn / stats.totalTickets) * 100)}%` 
                  : '0%'}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Check-in Rate
            </Typography>
          </CardContent>
        </Card>
      </Box>
      
      {/* Charts Section */}
      <Paper elevation={3} className="mt-6 p-4">
        <Typography variant="h6" gutterBottom>
          Check-in Statistics
        </Typography>
        
        {/* Use CSS-based layout instead of Grid props */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr', md: 'repeat(2, 1fr)' }, gap: 4 }}>
          {/* Check-in Status Pie Chart */}
          <Box>
            <Typography variant="subtitle1" align="center" className="mb-4">
              Check-in Status
            </Typography>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={checkInData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {checkInData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, 'Tickets']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Box>
          
          {/* Ticket Types Bar Chart */}
          <Box>
            <Typography variant="subtitle1" align="center" className="mb-4">
              Tickets by Type
            </Typography>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ticketTypeData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 40,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="total" name="Total Tickets" fill="#8884d8" />
                  <Bar dataKey="checkedIn" name="Checked In" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Box>
        </Box>
      </Paper>
      
      {/* Ticket Type Stats */}
      <Paper elevation={3} className="mt-6 p-4">
        <Typography variant="h6" gutterBottom>
          Ticket Type Statistics
        </Typography>
        
        {/* Use CSS-based layout instead of Grid props */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr', md: 'repeat(2, 1fr)' }, gap: 2, mt: 2 }}>
          {stats.ticketTypeStats.map((typeStat, index) => (
            <Card key={index}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {typeStat.ticketType}
                </Typography>
                
                {/* Use CSS-based layout instead of Grid props */}
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                  <Box>
                    <Typography variant="body2">
                      <strong>Total:</strong> {typeStat.total}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2">
                      <strong>Checked In:</strong> {typeStat.checkedIn}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2">
                      <strong>Percentage:</strong> {typeStat.percentage}%
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2">
                      <strong>Total Revenue:</strong> ${typeStat.totalRevenue.toFixed(2)}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2">
                      <strong>Checked In Revenue:</strong> ${typeStat.checkedInRevenue.toFixed(2)}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2">
                      <strong>Average Price:</strong> ${typeStat.averagePrice.toFixed(2)}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Paper>
    </Container>
  );
};

export default Dashboard;