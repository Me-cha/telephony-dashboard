import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Switch,
  FormControlLabel,
  FormGroup,
  Divider,
  TextField,
  Button,
  Alert,
  Grid,
} from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";

const SettingsPage = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    systemAlerts: true,
    agentUpdates: false,
    maintenanceNotices: true,
    apiKey: "sk-1234567890abcdef",
    defaultEnvironment: "production",
  });
  const [successMessage, setSuccessMessage] = useState("");

  const handleSettingChange = (setting) => (event) => {
    setSettings((prev) => ({
      ...prev,
      [setting]: event.target.checked,
    }));
  };

  const handleSave = () => {
    // Mock save logic
    console.log("Saving settings:", settings);
    setSuccessMessage("Settings saved successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const generateNewApiKey = () => {
    const newKey =
      "sk-" +
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);
    setSettings((prev) => ({
      ...prev,
      apiKey: newKey,
    }));
    setSuccessMessage("New API key generated!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure your preferences and system settings
        </Typography>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Notification Preferences
            </Typography>

            <FormGroup>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.emailNotifications}
                    onChange={handleSettingChange("emailNotifications")}
                  />
                }
                label="Email Notifications"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.systemAlerts}
                    onChange={handleSettingChange("systemAlerts")}
                  />
                }
                label="System Alerts"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.agentUpdates}
                    onChange={handleSettingChange("agentUpdates")}
                  />
                }
                label="Agent Update Notifications"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.maintenanceNotices}
                    onChange={handleSettingChange("maintenanceNotices")}
                  />
                }
                label="Maintenance Notices"
              />
            </FormGroup>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              API Configuration
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                API Key
              </Typography>
              <TextField
                fullWidth
                value={settings.apiKey}
                InputProps={{
                  readOnly: true,
                }}
                sx={{ mb: 1 }}
              />
              <Button
                variant="outlined"
                size="small"
                onClick={generateNewApiKey}
              >
                Generate New Key
              </Button>
            </Box>

            {user?.role === "admin" && (
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Default Environment
                </Typography>
                <TextField
                  select
                  fullWidth
                  value={settings.defaultEnvironment}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      defaultEnvironment: e.target.value,
                    }))
                  }
                  SelectProps={{
                    native: true,
                  }}
                >
                  <option value="production">Production</option>
                  <option value="development">Development</option>
                </TextField>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              System Information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Account Type
                </Typography>
                <Typography variant="body1">
                  {user?.role === "admin" ? "Administrator" : "Customer"}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Current Environment
                </Typography>
                <Typography variant="body1">
                  {user?.environment || "Production"}
                </Typography>
              </Grid>
              {user?.organizationName && (
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Organization
                  </Typography>
                  <Typography variant="body1">
                    {user.organizationName}
                  </Typography>
                </Grid>
              )}
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Last Login
                </Typography>
                <Typography variant="body1">Today, 10:30 AM</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button variant="contained" onClick={handleSave}>
              Save Settings
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SettingsPage;
