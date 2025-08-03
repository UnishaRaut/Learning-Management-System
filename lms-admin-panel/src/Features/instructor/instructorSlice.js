import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch instructors
export const fetchInstructors = createAsyncThunk(
  "instructor/fetchInstructors",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/admin/instructors", {
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        return rejectWithValue(error.message || "Failed to fetch instructors");
      }

      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message || "Server error while fetching instructors");
    }
  }
);

// Add new instructor
export const addInstructor = createAsyncThunk(
  "instructor/addInstructor",
  async (newInstructor, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/admin/instructors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newInstructor),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        return rejectWithValue(error.message || "Failed to add instructor");
      }

      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message || "Server error while adding instructor");
    }
  }
);

// Slice
const instructorSlice = createSlice({
  name: "instructor",
  initialState: {
    instructors: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchInstructors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInstructors.fulfilled, (state, action) => {
        state.loading = false;
        state.instructors = action.payload;
      })
      .addCase(fetchInstructors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // ADD
      .addCase(addInstructor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addInstructor.fulfilled, (state, action) => {
        state.loading = false;
        state.instructors.push(action.payload.instructor || action.payload); // support both formats
      })
      .addCase(addInstructor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default instructorSlice.reducer;
