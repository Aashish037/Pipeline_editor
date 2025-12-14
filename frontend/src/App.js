import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import { theme } from "./theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>
        <PipelineToolbar />
        <Box sx={{ flexGrow: 1, height: "100%", overflow: "hidden" }}>
          <PipelineUI />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
