import { configureStore } from "@reduxjs/toolkit";
import Auth from "../reducers/auth.slice";

export default configureStore({
  reducer: {
    Auth: Auth,
  },
});
