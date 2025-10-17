import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RowData {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
}

interface DataState {
  rows: RowData[];
  visibleColumns: string[];
}

const initialState: DataState = {
  rows: [
    { id: 1, name: "John Doe", email: "john@example.com", age: 28, role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", age: 32, role: "User" },
  ],
  visibleColumns: ["name", "email", "age", "role"],
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    addRow: (state, action: PayloadAction<RowData>) => {
      state.rows.push(action.payload);
    },
    setRows: (state, action: PayloadAction<RowData[]>) => {
      state.rows = action.payload;
    },
    setVisibleColumns: (state, action: PayloadAction<string[]>) => {
      state.visibleColumns = action.payload;
    },
  },
});

export const { addRow, setRows, setVisibleColumns } = dataSlice.actions;
export default dataSlice.reducer;
