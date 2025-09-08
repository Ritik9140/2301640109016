import React from "react";
import { Routes, Route, Link as RouterLink, Navigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Container, Button, Box } from "@mui/material";
import ShortenerPage from "./pages/ShortenerPage.jsx";
import StatsPage from "./pages/StatsPage.jsx";
import RedirectPage from "./pages/RedirectPage.jsx";
import { logEvent } from "./logger";

export default function App() {
  React.useEffect(() => {
    logEvent("app_loaded", { path: window.location.pathname });
  }, []);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
          <Button color="inherit" component={RouterLink} to="/">Shorten</Button>
          <Button color="inherit" component={RouterLink} to="/stats">Stats</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Routes>
          <Route path="/" element={<ShortenerPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/:code" element={<RedirectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </Box>
  );
}
