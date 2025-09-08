
import React, { useMemo } from "react";
import { Container, Typography, Card, CardContent, Divider, Grid, Chip } from "@mui/material";
import { loadLinks } from "../store";
import { toLocal } from "../utils";

export default function StatsPage() {
  const links = useMemo(() => loadLinks().sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt)), []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>Showing links created this session (persisted in your browser).</Typography>
      {links.map(l => (
        <Card key={l.code} sx={{ mb: 2 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={8}>
                <Typography variant="subtitle1"><strong>Short:</strong> {window.location.origin + "/" + l.code}</Typography>
                <Typography variant="subtitle1"><strong>Original:</strong> {l.longUrl}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="body2"><strong>Created:</strong> {toLocal(l.createdAt)}</Typography>
                <Typography variant="body2"><strong>Expires:</strong> {toLocal(l.expiresAt)}</Typography>
                <Typography variant="body2"><strong>Total Clicks:</strong> {l.totalClicks || 0}</Typography>
              </Grid>
            </Grid>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1">Click Details</Typography>
            {(!l.clicks || l.clicks.length === 0) && <Typography variant="body2">No clicks recorded yet.</Typography>}
            {l.clicks && l.clicks.map((c, i) => (
              <Grid container spacing={2} key={i} sx={{ my: 1 }}>
                <Grid item xs={12} md={4}><Typography variant="body2">{toLocal(c.ts)}</Typography></Grid>
                <Grid item xs={12} md={4}><Typography variant="body2">From: {c.referrer || "direct"}</Typography></Grid>
                <Grid item xs={12} md={4}><Typography variant="body2">Location: {c.tz || "unknown"}</Typography></Grid>
              </Grid>
            ))}
          </CardContent>
        </Card>
      ))}
      {links.length === 0 && <Typography>No links created yet.</Typography>}
    </Container>
  );
}
