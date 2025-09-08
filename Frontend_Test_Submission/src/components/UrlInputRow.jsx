
import React from "react";
import { TextField, Grid } from "@mui/material";

export default function UrlInputRow({ index, value, onChange }) {
  const handleChange = (key) => (e) => {
    onChange(index, { ...value, [key]: e.target.value });
  };

  return (
    <Grid container spacing={2} sx={{ mb: 1 }}>
      <Grid item xs={12} md={6}>
        <TextField
          label={`Original URL #${index + 1}`}
          fullWidth
          value={value.url}
          onChange={handleChange("url")}
          placeholder="https://example.com/very/long/link"
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField
          label="Validity (minutes)"
          type="number"
          fullWidth
          value={value.validity}
          onChange={handleChange("validity")}
          placeholder="Default 30"
          inputProps={{ min: 1 }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField
          label="Custom Shortcode (optional)"
          fullWidth
          value={value.code}
          onChange={handleChange("code")}
          placeholder="e.g., myLink1"
          inputProps={{ maxLength: 20 }}
        />
      </Grid>
    </Grid>
  );
}
