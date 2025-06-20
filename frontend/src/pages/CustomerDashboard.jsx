import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Call, Analytics, Schedule, SmartToy } from "@mui/icons-material";
import { mockAgents } from "../utils/mockData.js";
import { useAuth } from "../context/AuthContext.jsx";

const CustomerDashboard = () => {
  const { user } = useAuth();

  // Filter agents assigned to this customer (mock logic)
  const assignedAgents = mockAgents.filter((agent) =>
    agent.assignedCustomers.includes(user?.organizationName || "Acme Corp")
  );

  const stats = [
    {
      title: "Assigned Agents",
      value: assignedAgents.length,
      icon: <SmartToy sx={{ fontSize: 40 }} />,
      color: "#1976d2",
    },
    {
      title: "Calls This Month",
      value: "456",
      icon: <Call sx={{ fontSize: 40 }} />,
      color: "#2e7d32",
    },
    {
      title: "Avg Call Duration",
      value: "3m 24s",
      icon: <Schedule sx={{ fontSize: 40 }} />,
      color: "#ed6c02",
    },
    {
      title: "Success Rate",
      value: "94.2%",
      icon: <Analytics sx={{ fontSize: 40 }} />,
      color: "#9c27b0",
    },
  ];

  const recentCalls = [
    {
      caller: "+1-555-0123",
      agent: "Customer Support Agent",
      duration: "4m 12s",
      status: "Completed",
      time: "2 hours ago",
    },
    {
      caller: "+1-555-0456",
      agent: "Customer Support Agent",
      duration: "2m 45s",
      status: "Completed",
      time: "4 hours ago",
    },
    {
      caller: "+1-555-0789",
      agent: "Customer Support Agent",
      duration: "6m 33s",
      status: "Completed",
      time: "6 hours ago",
    },
  ];

  const handleStartSession = (agentId) => {
    // Mock function to start agent session
    alert(`Starting session with agent ID: ${agentId}`);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Customer Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome to {user?.organizationName}. Monitor your voice agents and
          track performance.
        </Typography>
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
            <Typography variant="h6" gutterBottom>
              Your Agents
            </Typography>
            <Grid container spacing={2}>
              {assignedAgents.map((agent) => (
                <Grid item xs={12} sm={6} key={agent.id}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {agent.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        {agent.agentId}
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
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
                      </Box>
                      <Button
                        variant="contained"
                        fullWidth
                        onClick={() => handleStartSession(agent.agentId)}
                        disabled={agent.status !== "Active"}
                      >
                        Start Session
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Calls
            </Typography>
            <List dense>
              {recentCalls.map((call, index) => (
                <ListItem key={index} divider>
                  <ListItemText
                    primary={call.caller}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {call.agent} • {call.duration}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {call.time}
                        </Typography>
                      </Box>
                    }
                  />
                  <Chip label={call.status} size="small" color="success" />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CustomerDashboard;
