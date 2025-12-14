// submit.js
import { Button, Box } from "@mui/material";
import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";

export const SubmitButton = () => {
  const { nodes, edges, clearCanvas } = useStore(
    useShallow((state) => ({
      nodes: state.nodes,
      edges: state.edges,
      clearCanvas: state.clearCanvas,
    }))
  );

  const handleSubmit = async () => {
    try {
      console.log("Submitting pipeline data:", { nodes, edges });
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();
      console.log("Received response from backend:", data);

      alert(
        `Pipeline Analysis:\n` +
          `Number of Nodes: ${data.num_nodes}\n` +
          `Number of Edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag}`
      );
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      alert("Failed to submit pipeline. Ensure backend is running.");
    }
  };

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        sx={{
          fontWeight: "bold",
        }}
      >
        Submit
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
