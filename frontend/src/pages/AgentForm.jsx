import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { mockAgents, mockPrompts, providerOptions } from "../utils/mockData.js";
import { useAuth } from "../context/AuthContext.jsx";

const AgentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    agentId: "",
    pipelineType: "Cascaded",
    sttProvider: "",
    llmProvider: "",
    ttsProvider: "",
    stsProvider: "",
    transport: "",
    promptId: "",
    status: "Active",
    environment: user?.environment || "production",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit) {
      const agent = mockAgents.find((a) => a.id === parseInt(id));
      if (agent) {
        setFormData({
          name: agent.name,
          agentId: agent.agentId,
          pipelineType: agent.pipelineType,
          sttProvider: agent.sttProvider || "",
          llmProvider: agent.llmProvider || "",
          ttsProvider: agent.ttsProvider || "",
          stsProvider: agent.stsProvider || "",
          transport: agent.transport,
          promptId: agent.promptId,
          status: agent.status,
          environment: agent.environment,
        });
      }
    }
  }, [id, isEdit]);

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Agent name is required";
    if (!formData.agentId.trim()) newErrors.agentId = "Agent ID is required";
    if (!formData.transport) newErrors.transport = "Transport is required";
    if (!formData.promptId) newErrors.promptId = "Prompt selection is required";

    if (formData.pipelineType === "Cascaded") {
      if (!formData.sttProvider)
        newErrors.sttProvider =
          "STT Provider is required for Cascaded pipeline";
      if (!formData.llmProvider)
        newErrors.llmProvider =
          "LLM Provider is required for Cascaded pipeline";
      if (!formData.ttsProvider)
        newErrors.ttsProvider =
          "TTS Provider is required for Cascaded pipeline";
    } else if (formData.pipelineType === "Speech-to-Speech") {
      if (!formData.stsProvider)
        newErrors.stsProvider =
          "STS Provider is required for Speech-to-Speech pipeline";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      // Mock save logic
      console.log("Saving agent:", formData);
      alert(`Agent ${isEdit ? "updated" : "created"} successfully!`);
      navigate("/agents");
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {isEdit ? "Edit Agent" : "Create New Agent"}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure your voice agent settings and providers
        </Typography>
      </Box>

      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Agent Name"
                value={formData.name}
                onChange={handleChange("name")}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Agent ID"
                value={formData.agentId}
                onChange={handleChange("agentId")}
                error={!!errors.agentId}
                helperText={errors.agentId}
                required
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Pipeline Type</InputLabel>
                <Select
                  value={formData.pipelineType}
                  label="Pipeline Type"
                  onChange={handleChange("pipelineType")}
                >
                  <MenuItem value="Cascaded">Cascaded</MenuItem>
                  <MenuItem value="Speech-to-Speech">Speech-to-Speech</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.status === "Active"}
                    onChange={(e) =>
                      handleChange("status")({
                        target: {
                          value: e.target.checked ? "Active" : "Inactive",
                        },
                      })
                    }
                  />
                }
                label="Active"
              />
            </Grid>

            <Grid item xs={12}>
              <Divider />
            </Grid>

            {/* Provider Configuration */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Provider Configuration
              </Typography>
              <Alert severity="info" sx={{ mb: 2 }}>
                Provider selection depends on your pipeline type. Cascaded
                requires STT, LLM, and TTS providers, while Speech-to-Speech
                requires an STS provider.
              </Alert>
            </Grid>

            {formData.pipelineType === "Cascaded" && (
              <>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth error={!!errors.sttProvider}>
                    <InputLabel>STT Provider *</InputLabel>
                    <Select
                      value={formData.sttProvider}
                      label="STT Provider *"
                      onChange={handleChange("sttProvider")}
                    >
                      {providerOptions.stt.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {errors.sttProvider && (
                    <Typography variant="caption" color="error">
                      {errors.sttProvider}
                    </Typography>
                  )}
                </Grid>

                <Grid item xs={12} md={4}>
                  <FormControl fullWidth error={!!errors.llmProvider}>
                    <InputLabel>LLM Provider *</InputLabel>
                    <Select
                      value={formData.llmProvider}
                      label="LLM Provider *"
                      onChange={handleChange("llmProvider")}
                    >
                      {providerOptions.llm.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {errors.llmProvider && (
                    <Typography variant="caption" color="error">
                      {errors.llmProvider}
                    </Typography>
                  )}
                </Grid>

                <Grid item xs={12} md={4}>
                  <FormControl fullWidth error={!!errors.ttsProvider}>
                    <InputLabel>TTS Provider *</InputLabel>
                    <Select
                      value={formData.ttsProvider}
                      label="TTS Provider *"
                      onChange={handleChange("ttsProvider")}
                    >
                      {providerOptions.tts.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {errors.ttsProvider && (
                    <Typography variant="caption" color="error">
                      {errors.ttsProvider}
                    </Typography>
                  )}
                </Grid>
              </>
            )}

            {formData.pipelineType === "Speech-to-Speech" && (
              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.stsProvider}>
                  <InputLabel>STS Provider *</InputLabel>
                  <Select
                    value={formData.stsProvider}
                    label="STS Provider *"
                    onChange={handleChange("stsProvider")}
                  >
                    {providerOptions.sts.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {errors.stsProvider && (
                  <Typography variant="caption" color="error">
                    {errors.stsProvider}
                  </Typography>
                )}
              </Grid>
            )}

            <Grid item xs={12} md={6}>
              <FormControl fullWidth error={!!errors.transport}>
                <InputLabel>Transport *</InputLabel>
                <Select
                  value={formData.transport}
                  label="Transport *"
                  onChange={handleChange("transport")}
                >
                  {providerOptions.transport.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {errors.transport && (
                <Typography variant="caption" color="error">
                  {errors.transport}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12}>
              <Divider />
            </Grid>

            {/* Prompt Configuration */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Prompt Configuration
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.promptId}>
                <InputLabel>Select Prompt *</InputLabel>
                <Select
                  value={formData.promptId}
                  label="Select Prompt *"
                  onChange={handleChange("promptId")}
                >
                  {mockPrompts.map((prompt) => (
                    <MenuItem key={prompt.id} value={prompt.id}>
                      <Box>
                        <Typography variant="body1">{prompt.name}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          v{prompt.currentVersion} • {prompt.label}
                        </Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {errors.promptId && (
                <Typography variant="caption" color="error">
                  {errors.promptId}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                <Button variant="outlined" onClick={() => navigate("/agents")}>
                  Cancel
                </Button>
                <Button type="submit" variant="contained">
                  {isEdit ? "Update Agent" : "Create Agent"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default AgentForm;
