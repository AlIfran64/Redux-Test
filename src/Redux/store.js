import { configureStore } from "@reduxjs/toolkit"; // Step-1: Import configureStore from Redux Toolkit
import myCounter from "./counterSlice"; // Import the counter reducer

const store = configureStore({
  reducer: {
    counter: myCounter, // Step-3: Add the counter reducer to the store
  },
});

export default store; // Step-2: Export the configured store
