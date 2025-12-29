import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isUserAuthenticated: false,
};

const auth = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authenticateUser: (state) => {
      state.isUserAuthenticated = true;
    },
  },
});

export const { authenticateUser } = auth.actions;
export default auth.reducer;
