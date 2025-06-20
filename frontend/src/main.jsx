import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import App from "./App.jsx";
import getTheme from "./theme/theme.js";
import { ColorModeProvider, useColorMode } from "./theme/ColorModeContext.jsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import { HookProvider } from "./context/hookContext.jsx";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import store from "./store/store.js";

const Main = () => {
  const { mode } = useColorMode();
  const theme = React.useMemo(() => getTheme(mode), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
};

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ColorModeProvider>
      <HookProvider>
        <AuthProvider>
          <BrowserRouter>
            <Main />
          </BrowserRouter>
        </AuthProvider>
      </HookProvider>
    </ColorModeProvider>
  </Provider>
);
