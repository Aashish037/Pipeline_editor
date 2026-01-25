// submit.js
import { useState } from "react";
import { Button, Box, CircularProgress } from "@mui/material";
import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";

// Define backend API endpoint
const API_URL = "http://127.0.0.1:8000/pipelines/parse";

export const SubmitButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { nodes, edges, clearCanvas } = useStore(
    useShallow((state) => ({
      nodes: state.nodes,
      edges: state.edges,
      clearCanvas: state.clearCanvas,
    })),
  );

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      console.log("Submitting pipeline data:", { nodes, edges });

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Received response from backend:", data);

      alert(
        `Pipeline Analysis:\n` +
          `Number of Nodes: ${data.num_nodes}\n` +
          `Number of Edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag}`,
      );
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      alert(
        "Failed to submit pipeline. Ensure backend is running.\nDetails: " +
          error.message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        disabled={isLoading}
        sx={{
          fontWeight: "bold",
          minWidth: "120px",
        }}
      >
        {isLoading ? <CircularProgress size={24} color="inherit" /> : "Submit"}
      </Button>
      <Button
        variant="outlined"
        color="secondary"
        onClick={clearCanvas}
        sx={{
          fontWeight: "bold",
        }}
      >
        Clear
      </Button>
    </Box>
  );
};
