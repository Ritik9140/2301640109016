
import React, { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { Container, Typography, Alert, Button } from "@mui/material";
import { findByCode, recordClick } from "../store";
import { isExpired } from "../utils";
import { logEvent } from "../logger";

export default function RedirectPage() {
  const { code } = useParams();
  const [msg, setMsg] = useState("Processing...");
  const [ok, setOk] = useState(false);
  const [target, setTarget] = useState("");

  useEffect(() => {
    const link = findByCode(code);
    if (!link) {
      setMsg("Short link not found.");
      logEvent("redirect_not_found", { code });
      return;
    }
    if (isExpired(link.expiresAt)) {
      setMsg("This short link has expired.");
      logEvent("redirect_expired", { code });
      return;
    }
    // Record click analytics
    const click = {
      ts: new Date().toISOString(),
      referrer: document.referrer || "",
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || ""
    };
    recordClick(code, click);
    setTarget(link.longUrl);
    setOk(true);
    setMsg("Redirecting...");
    // Perform redirect
    setTimeout(() => {
      window.location.replace(link.longUrl);
    }, 600);
  }, [code]);

  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: "center" }}>
      {ok ? (
        <>
          <Typography variant="h5" gutterBottom>{msg}</Typography>
          <Typography variant="body2">Destination: {target}</Typography>
        </>
      ) : (
        <>
          <Alert severity="error" sx={{ mb: 2 }}>{msg}</Alert>
          <Button component={RouterLink} to="/" variant="contained">Create a new short link</Button>
        </>
      )}
    </Container>
  );
}
