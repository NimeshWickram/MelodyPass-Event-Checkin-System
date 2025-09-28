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
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { 
  AttachMoney, 
  TrendingUp, 
  TrendingDown,
  AccountBalance
} from '@mui/icons-material';
import { ticketAPI } from '../services/api';
// Import Recharts components
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Finance = () => {
  const [financeStats, setFinanceStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];
  
  // Chart data preparation functions
  const prepareRevenueByTicketTypeData = (revenueByTicketType) => {
    return revenueByTicketType.map(type => ({
      name: type.ticketType,
      revenue: type.totalRevenue,
      checkedInRevenue: type.checkedInRevenue,
      ticketCount: type.ticketCount
    }));
  };
  
  const prepareMonthlyRevenueData = (monthlyRevenue) => {
    return monthlyRevenue.map(month => ({
      name: month.month,
      revenue: month.revenue,
      ticketsSold: month.ticketsSold
    }));
  };

  useEffect(() => {
    fetchFinanceStats();
  }, []);

  const fetchFinanceStats = async () => {
    try {
      setLoading(true);
      const response = await ticketAPI.getFinanceStats();
      setFinanceStats(response.data);
    } catch (err) {
      console.error('Failed to fetch finance stats:', err);
      setError('Failed to load finance data. Please try again.');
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
  const revenueByTicketTypeData = financeStats.revenueByTicketType ? prepareRevenueByTicketTypeData(financeStats.revenueByTicketType) : [];
  const monthlyRevenueData = financeStats.monthlyRevenue ? prepareMonthlyRevenueData(financeStats.monthlyRevenue) : [];

  return (
    <Container maxWidth="lg" className="py-8">
      <Typography variant="h4" gutterBottom align="center" color="primary">
        Finance Dashboard
      </Typography>
      
      {/* Use CSS-based layout instead of Grid props */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {/* Total Revenue Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <AttachMoney className="text-green-500 mr-2" />
              <Typography variant="h5" component="div">
                ${financeStats.totalRevenue.toFixed(2)}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Total Revenue
            </Typography>
          </CardContent>
        </Card>
        
        {/* Checked In Revenue Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <TrendingUp className="text-blue-500 mr-2" />
              <Typography variant="h5" component="div">
                ${financeStats.checkedInRevenue.toFixed(2)}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Checked In Revenue
            </Typography>
          </CardContent>
        </Card>
        
        {/* Pending Revenue Card */}
        <Card>
          <CardContent>
            <Box className="flex items-center">
              <TrendingDown className="text-orange-500 mr-2" />
              <Typography variant="h5" component="div">
                ${financeStats.pendingRevenue.toFixed(2)}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Pending Revenue
            </Typography>
          </CardContent>
        </Card>
      </Box>
      
      {/* Charts Section */}
      <Paper elevation={3} className="mt-6 p-4">
        <Typography variant="h6" gutterBottom>
          Financial Charts
        </Typography>
        
        {/* Use CSS-based layout instead of Grid props */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 4, mt: 2 }}>
          {/* Revenue by Ticket Type Bar Chart */}
          <Box>
            <Typography variant="subtitle1" align="center" className="mb-4">
              Revenue by Ticket Type
            </Typography>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={revenueByTicketTypeData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 60,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Revenue']} />
                  <Legend />
                  <Bar dataKey="revenue" name="Total Revenue" fill="#8884d8" />
                  <Bar dataKey="checkedInRevenue" name="Checked In Revenue" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Box>
          
          {/* Monthly Revenue Trend Line Chart */}
          <Box>
            <Typography variant="subtitle1" align="center" className="mb-4">
              Revenue Trend
            </Typography>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyRevenueData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 40,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => {
                    if (name === 'revenue') {
                      return [`$${value.toFixed(2)}`, 'Revenue'];
                    }
                    return [value, 'Tickets'];
                  }} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    name="Revenue" 
                    stroke="#8884d8" 
                    activeDot={{ r: 8 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ticketsSold" 
                    name="Tickets Sold" 
                    stroke="#82ca9d" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Box>
        </Box>
      </Paper>
      
      {/* Revenue by Ticket Type */}
      <Paper elevation={3} className="mt-6 p-4">
        <Typography variant="h6" gutterBottom>
          Revenue by Ticket Type
        </Typography>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Ticket Type</TableCell>
                <TableCell align="right">Total Revenue</TableCell>
                <TableCell align="right">Checked In Revenue</TableCell>
                <TableCell align="right">Ticket Count</TableCell>
                <TableCell align="right">Average Price</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {financeStats.revenueByTicketType.map((type, index) => (
                <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {type.ticketType}
                  </TableCell>
                  <TableCell align="right">${type.totalRevenue.toFixed(2)}</TableCell>
                  <TableCell align="right">${type.checkedInRevenue.toFixed(2)}</TableCell>
                  <TableCell align="right">{type.ticketCount}</TableCell>
                  <TableCell align="right">${type.averagePrice.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
      {/* Monthly Revenue */}
      <Paper elevation={3} className="mt-6 p-4">
        <Typography variant="h6" gutterBottom>
          Monthly Revenue
        </Typography>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Month</TableCell>
                <TableCell align="right">Revenue</TableCell>
                <TableCell align="right">Tickets Sold</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {financeStats.monthlyRevenue.map((month, index) => (
                <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {month.month}
                  </TableCell>
                  <TableCell align="right">${month.revenue.toFixed(2)}</TableCell>
                  <TableCell align="right">{month.ticketsSold}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default Finance;