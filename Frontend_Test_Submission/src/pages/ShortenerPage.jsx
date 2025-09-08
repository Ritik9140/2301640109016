
import React, { useState } from "react";
import { Box, Button, Card, CardContent, Chip, Container, Divider, Typography, Alert } from "@mui/material";
import UrlInputRow from "../components/UrlInputRow.jsx";
import { isValidHttpUrl, minutesFromNow, toLocal, validateShortcode } from "../utils";
import { saveLink, generateUniqueCode, codeExists } from "../store";
import { logEvent } from "../logger";

const MAX_ROWS = 5;

export default function ShortenerPage() {
  const [rows, setRows] = useState(Array.from({ length: MAX_ROWS }, () => ({ url: "", validity: "", code: "" })));
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const onRowChange = (i, value) => {
    const copy = [...rows];
    copy[i] = value;
    setRows(copy);
  };

  const validateRow = (r, idx) => {
    if (!r.url?.trim()) return { ok: false, msg: `Row ${idx+1}: URL is required` };
    if (!isValidHttpUrl(r.url)) return { ok: false, msg: `Row ${idx+1}: Invalid URL` };
    let mins = r.validity?.trim() ? parseInt(r.validity, 10) : 30;
    if (Number.isNaN(mins) || mins <= 0) return { ok: false, msg: `Row ${idx+1}: Validity must be a positive integer` };
    const sc = validateShortcode(r.code);
    if (!sc.ok) return { ok: false, msg: `Row ${idx+1}: ${sc.msg}` };
    if (r.code && codeExists(r.code)) return { ok: false, msg: `Row ${idx+1}: Shortcode already in use` };
    return { ok: true, mins };
  };

  const handleShorten = () => {
    setError("");
    setResults([]);
    let created = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r.url) continue; // skip empty rows
      const v = validateRow(r, i);
      if (!v.ok) { setError(v.msg); logEvent("validation_error", { msg: v.msg }); return; }
      const code = r.code?.trim() || generateUniqueCode();
      const createdAt = new Date().toISOString();
      const expiresAt = minutesFromNow(v.mins);
      const link = {
        code,
        longUrl: r.url.trim(),
        createdAt,
        expiresAt,
        totalClicks: 0,
        clicks: []
      };
      saveLink(link);
      created.push(link);
    }
    if (created.length === 0) {
      setError("Please fill at least one URL to shorten.");
      logEvent("validation_error", { msg: "empty_submit" });
      return;
    }
    setResults(created);
    logEvent("batch_shorten_success", { count: created.length });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>React URL Shortener</Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Enter up to 5 URLs. Leave validity blank for 30 minutes. Optional custom shortcode must be alphanumeric (3–20 chars).
      </Typography>

      <Card elevation={3}>
        <CardContent>
          {rows.map((row, i) => (
            <UrlInputRow key={i} index={i} value={row} onChange={onRowChange} />
          ))}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Button variant="contained" onClick={handleShorten}>Shorten</Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>Shortened Links</Typography>
          <Divider sx={{ mb: 2 }} />
          {results.map((r) => (
            <Card key={r.code} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="subtitle1">
                  <strong>Original:</strong> {r.longUrl}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Short:</strong> {window.location.origin + "/" + r.code}{" "}
                  <Chip size="small" label="copy" clickable onClick={() => navigator.clipboard.writeText(window.location.origin + "/" + r.code)} />
                </Typography>
                <Typography variant="body2">
                  Expires: {toLocal(r.expiresAt)}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
}
