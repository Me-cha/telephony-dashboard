import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Chip,
  Button,
} from "@mui/material";
import { Group, TrendingUp, Speed, SmartToy } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { mockAgents, mockCustomers } from "../utils/mockData.js";
import { useAuth } from "../context/AuthContext.jsx";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    {
      title: "Total Agents",
      value: mockAgents.filter(
        (agent) => agent.environment === user?.environment
      ).length,
      icon: <SmartToy sx={{ fontSize: 40 }} />,
      color: "#1976d2",
    },
    {
      title: "Active Customers",
      value: mockCustomers.filter((customer) => customer.status === "Active")
        .length,
      icon: <Group sx={{ fontSize: 40 }} />,
      color: "#2e7d32",
    },
    {
      title: "Total Calls Today",
      value: "1,234",
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      color: "#ed6c02",
    },
    {
      title: "Avg Response Time",
      value: "2.3s",
      icon: <Speed sx={{ fontSize: 40 }} />,
      color: "#9c27b0",
    },
  ];

  const recentActivity = [
    {
      action: 'Agent "Customer Support" updated',
      time: "2 hours ago",
      type: "success",
    },
    {
      action: 'New customer "TechCorp" registered',
      time: "4 hours ago",
      type: "info",
    },
    {
      action: 'Prompt "Sales Assistant" modified',
      time: "6 hours ago",
      type: "warning",
    },
    {
      action: 'Agent "Tech Support" deployed',
      time: "1 day ago",
      type: "success",
    },
  ];

  const currentEnvironmentAgents = mockAgents.filter(
    (agent) => agent.environment === user?.environment
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your voice agents and monitor system performance
        </Typography>
        <Chip
          label={`Environment: ${user?.environment || "production"}`}
          color={user?.environment === "development" ? "warning" : "success"}
          sx={{ mt: 1 }}
        />
      </Box>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography color="text.secondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6">Agents ({user?.environment})</Typography>
              <Button
                variant="contained"
                onClick={() => navigate("/agents/new")}
              >
                Create Agent
              </Button>
            </Box>
            <List>
              {currentEnvironmentAgents.map((agent) => (
                <ListItem key={agent.id} divider>
                  <ListItemText
                    primary={agent.name}
                    secondary={
                      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                        <Chip
                          label={agent.status}
                          size="small"
                          color={
                            agent.status === "Active" ? "success" : "default"
                          }
                        />
                        <Chip
                          label={agent.pipelineType}
                          size="small"
                          variant="outlined"
                        />
                        <Chip
                          label={`${agent.assignedCustomers.length} customers`}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
            <Button
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => navigate("/agents")}
            >
              View All Agents
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <List dense>
              {recentActivity.map((activity, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={activity.action}
                    secondary={activity.time}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
