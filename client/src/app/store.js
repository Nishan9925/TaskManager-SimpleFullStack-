import { configureStore } from "@reduxjs/toolkit";

import tasksReducer from "../features/tasks/tasksSlice";

export let store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});
