'use client';

import React from "react";
import { Button, Stack } from "@mui/material";
import Papa from "papaparse";
import { saveAs } from "file-saver";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

type RowData = {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
};

export default function ImportExportControls() {
  const { rows, visibleColumns } = useSelector((state: RootState) => state.data);

  const handleExport = () => {
    const csv = Papa.unparse(
      rows.map(row => {
        const filtered: Partial<RowData> = {};
        visibleColumns.forEach(col => {
          const key = col as keyof RowData; // TypeScript knows this key exists
          filtered[key] = row[key] as any;   // <-- assert `as any` to remove the red line
        });
        return filtered;
      })
    );

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "table-data.csv");
  };

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
      <Button variant="outlined" onClick={handleExport}>
        Export CSV
      </Button>
    </Stack>
  );
}
