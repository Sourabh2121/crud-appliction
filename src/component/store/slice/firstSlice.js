import { createSlice } from "@reduxjs/toolkit";

const firstSlice = createSlice({
  name: "listSlice",
  initialState: {
    userName: "",
    password: "",
    conPassword: "",
    error: "",
  },
  reducers: {
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setConPassword: (state, action) => {
      state.conPassword = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setUserName, setPassword, setConPassword, setError } =
  firstSlice.actions;
export const selectName = (state) => state.listSlice.userName;
export const selectPassword = (state) => state.listSlice.password;
export const selectConPassword = (state) => state.listSlice.conPassword;
export const selectError = (state) => state.listSlice.error;

export default firstSlice.reducer;
