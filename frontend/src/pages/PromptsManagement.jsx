import React, { useState } from 'react';
import {
  Box,
  Typography,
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Search,
  Edit,
  Visibility
} from '@mui/icons-material';
import { mockPrompts } from '../utils/mockData.js';

const PromptsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editVersion, setEditVersion] = useState('');
  const [editLabel, setEditLabel] = useState('');

  const filteredPrompts = mockPrompts.filter(prompt =>
    prompt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prompt.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleView = (prompt) => {
    setSelectedPrompt(prompt);
    setViewDialogOpen(true);
  };

  const handleEdit = (prompt) => {
    setSelectedPrompt(prompt);
    setEditContent(prompt.content);
    setEditVersion(prompt.currentVersion);
    setEditLabel(prompt.label);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    console.log('Saving prompt changes:', {
      id: selectedPrompt.id,
      content: editContent,
      version: editVersion,
      label: editLabel
    });
    alert('Prompt updated successfully!');
    setEditDialogOpen(false);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Prompts Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and configure prompts from Langfuse for your voice agents
        </Typography>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            placeholder="Search prompts..."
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
              <TableCell>Prompt Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Current Version</TableCell>
              <TableCell>Label</TableCell>
              <TableCell>Last Updated</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPrompts.map((prompt) => (
              <TableRow key={prompt.id} hover>
                <TableCell>
                  <Typography variant="subtitle2">
                    {prompt.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ID: {prompt.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {prompt.description}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    v{prompt.currentVersion}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={prompt.label}
                    size="small"
                    color={prompt.label === 'production' ? 'success' : 'warning'}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {prompt.lastUpdated}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleView(prompt)} title="View Content">
                    <Visibility />
                  </IconButton>
                  <IconButton onClick={() => handleEdit(prompt)} title="Edit Prompt">
                    <Edit />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* View Prompt Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          View Prompt: {selectedPrompt?.name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Version: {selectedPrompt?.currentVersion} • Label: {selectedPrompt?.label}
            </Typography>
          </Box>
          <Paper sx={{ p: 2, backgroundColor: 'grey.50', maxHeight: 400, overflow: 'auto' }}>
            <Typography variant="body2" component="pre" sx={{ whiteSpace: 'pre-wrap' }}>
              {selectedPrompt?.content}
            </Typography>
          </Paper>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Prompt Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Edit Prompt: {selectedPrompt?.name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 2, mb: 2, mt: 1 }}>
            <TextField
              label="Version"
              value={editVersion}
              onChange={(e) => setEditVersion(e.target.value)}
              size="small"
              sx={{ minWidth: 120 }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Label</InputLabel>
              <Select
                value={editLabel}
                label="Label"
                onChange={(e) => setEditLabel(e.target.value)}
              >
                <MenuItem value="production">production</MenuItem>
                <MenuItem value="development">development</MenuItem>
                <MenuItem value="staging">staging</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <TextField
            fullWidth
            multiline
            rows={12}
            label="Prompt Content"
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PromptsManagement;