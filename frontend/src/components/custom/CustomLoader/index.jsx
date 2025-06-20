import React from "react";
import Backdrop from "@mui/material/Backdrop";
import { HashLoader } from "react-spinners";
import { Stack, styled } from "@mui/material";

const CustomLoaderWrapper = styled(Stack)(({ theme }) => ({
  width: "fit-content",
  height: "auto",
  padding: theme.spacing(2),
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0px 0px 0px 5px #fdfdfd",
}));

const CustomLoader = ({ open, onClose }) => {
  return (
    <div>
      <Backdrop
        sx={{ color: "#fff", zIndex: 99999999999 }}
        open={open}
        onClose={onClose}
      >
        <CustomLoaderWrapper>
          <HashLoader color="#101010" />
        </CustomLoaderWrapper>
      </Backdrop>
    </div>
  );
};

export default CustomLoader;
