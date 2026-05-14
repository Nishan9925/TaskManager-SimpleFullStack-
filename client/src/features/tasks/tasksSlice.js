import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import axios from "axios";

let API_URL = "http://localhost:5000/tasks";

export let fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",

  async function () {
    let response = await axios.get(API_URL);

    return response.data;
  }
);

export let createTask = createAsyncThunk(
  "tasks/createTask",

  async function (title) {
    let response = await axios.post(API_URL, {
      title: title,
    });

    return response.data;
  }
);

export let deleteTask = createAsyncThunk(
  "tasks/deleteTask",

  async function (id) {
    await axios.delete(`${API_URL}/${id}`);

    return id;
  }
);

let tasksSlice = createSlice({
  name: "tasks",

  initialState: {
    items: [],
    loading: false,
  },

  reducers: {},

  extraReducers: function (builder) {
    builder

      // FETCH
      .addCase(fetchTasks.pending, function (state) {
        state.loading = true;
      })

      .addCase(fetchTasks.fulfilled, function (state, action) {
        state.loading = false;

        state.items = action.payload;
      })

      // CREATE
      .addCase(createTask.fulfilled, function (state, action) {
        state.items.push(action.payload);
      })

      // DELETE
      .addCase(deleteTask.fulfilled, function (state, action) {
        state.items = state.items.filter(function (task) {
          return task.id !== action.payload;
        });
      });
  },
});

export default tasksSlice.reducer;
