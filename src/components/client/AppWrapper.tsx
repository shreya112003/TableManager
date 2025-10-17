'use client';

import React from "react";
import DataTable from "../table/DataTable";
import ImportExportControls from "../importexport/ImportExportControls";
import { Stack, Typography } from "@mui/material";

export default function AppWrapper() {
  return (
    <div style={{ padding: 20 }}>
      <Stack spacing={2}>
        <Typography variant="h4">Dynamic Data Table</Typography>
        <ImportExportControls />
        <DataTable />
      </Stack>
    </div>
  );
}
