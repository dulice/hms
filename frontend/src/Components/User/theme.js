import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontSize: 14,
    body2: {
      fontSize: 14,
    },
    h1: {
      fontWeight: "bold",
      fontSize: 40,
    },
    h2: {
      fontWeight: "bold",
      fontSize: 36,
    },
    h3: {
      fontWeight: "bold",
      fontSize: 30,
    },
    h4: {
      fontWeight: "bold",
      fontSize: 24,
    },
    h5: {
      fontWeight: "bold",
      fontSize: 18,
    },
    h6: {
      fontWeight: "bold",
      fontSize: 16,
    },
  },

  components: {
    MuiChip: {
      styleOverrides: {
        label: {
          fontSize: "14px",
          fontWeight: "normal",
        },
      },
    },
  },
});
