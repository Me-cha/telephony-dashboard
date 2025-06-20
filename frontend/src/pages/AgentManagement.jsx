import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  Add,
  Search,
  MoreVert,
  Edit,
  Delete,
  Assignment,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { mockAgents, mockCustomers } from "../utils/mockData.js";
import { useAuth } from "../context/AuthContext.jsx";

const AgentManagement = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const filteredAgents = mockAgents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.agentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEnvironment = agent.environment === user?.environment;
    return matchesSearch && matchesEnvironment;
  });

  const handleMenuOpen = (event, agent) => {
    setAnchorEl(event.currentTarget);
    setSelectedAgent(agent);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedAgent(null);
  };

  const handleEdit = () => {
    if (selectedAgent) {
      navigate(`/agents/edit/${selectedAgent.id}`);
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteConfirm = () => {
    // Mock delete logic
    console.log("Deleting agent:", selectedAgent?.id);
    setDeleteDialogOpen(false);
    setSelectedAgent(null);
  };

  const handleAssign = () => {
    // Mock assign logic
    alert(`Assign agent ${selectedAgent?.name} to customers`);
    handleMenuClose();
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" gutterBottom>
            Agent Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create, configure, and manage your voice agents
          </Typography>
          <Chip
            label={`Environment: ${user?.environment || "production"}`}
            color={user?.environment === "development" ? "warning" : "success"}
            sx={{ mt: 1 }}
          />
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate("/agents/new")}
        >
          Create Agent
        </Button>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            placeholder="Search agents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Agent Name</TableCell>
              <TableCell>Agent ID</TableCell>
              <TableCell>Pipeline Type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Assigned Customers</TableCell>
              <TableCell>Version</TableCell>
              <TableCell>Last Modified</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAgents.map((agent) => (
              <TableRow key={agent.id} hover>
                <TableCell>
                  <Typography variant="subtitle2">{agent.name}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {agent.agentId}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={agent.pipelineType}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={agent.status}
                    size="small"
                    color={agent.status === "Active" ? "success" : "default"}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {agent.assignedCustomers.length} customers
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {agent.assignedCustomers.join(", ")}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    v{agent.configVersion}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{agent.lastModified}</Typography>
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={(e) => handleMenuOpen(e, agent)}>
                    <MoreVert />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleAssign}>
          <Assignment sx={{ mr: 1 }} />
          Assign to Customers
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
          <Delete sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Agent</DialogTitle>
        <DialogContent>
          Are you sure you want to delete the agent "{selectedAgent?.name}"?
          This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AgentManagement;
