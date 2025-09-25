import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8080/students";

// Lấy danh sách sinh viên
export const fetchStudents = createAsyncThunk("students/fetch", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

// Thêm sinh viên
export const addStudent = createAsyncThunk(
  "students/add",
  async (student: { name: string; age: number; grade: string }) => {
    const res = await axios.post(API_URL, student);
    return res.data;
  }
);

const studentSlice = createSlice({
  name: "students",
  initialState: {
    list: [] as any[],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state) => {
        state.loading = false;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.list.push(action.payload); // Thêm ngay vào danh sách
      });
  },
});

export default studentSlice.reducer;
