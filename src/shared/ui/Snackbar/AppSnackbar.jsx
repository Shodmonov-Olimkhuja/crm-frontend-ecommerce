import { useEffect, useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function AppSnackbar({ title, icon }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={4500}
      onClose={handleClose}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}

    >
      <Alert
        onClose={handleClose}
        severity={`${icon}`}
        variant="filled"
        sx={{
          width: "100%",
          backgroundColor: `${icon == "warning" ? 'red' : 'green'}`,
          marginTop: '25px',
        }}
      >
        {title}
      </Alert>
    </Snackbar>
  );
}
