import React, { createContext, useState } from "react";
import { useDispatch } from "react-redux";

const HookContext = createContext();

const HookProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [showLoader, setShowLoader] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [status, setStatus] = useState("success");
  const [message, setMessage] = useState("");

  return (
    <HookContext.Provider
      value={{
        showLoader,
        setShowLoader,
        showSnackbar,
        setShowSnackbar,
        status,
        setStatus,
        message,
        setMessage,
        dispatch,
      }}
    >
      {children}
    </HookContext.Provider>
  );
};

export { HookProvider, HookContext };
