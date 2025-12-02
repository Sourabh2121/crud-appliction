import { configureStore } from "@reduxjs/toolkit";
import firstSlice from "@/component/store/slice/firstSlice";

const store = configureStore({
  reducer: {
    listSlice: firstSlice,
  },
});

export default store;
