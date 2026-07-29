import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: localStorage.getItem("token"),
  id: localStorage.getItem("id"),
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
 loginSuccess: (state, action) => {
  state.token = action.payload.token;
  state.id = action.payload.id;

  localStorage.setItem("token", action.payload.token);
  localStorage.setItem("id", action.payload.id);
},

    logout: (state) => {
      state.token = null;
      state.id = null;

      localStorage.removeItem("token");
      localStorage.removeItem("id");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;