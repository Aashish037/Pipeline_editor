// draggableNode.js
import { Paper, Typography, Box } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <Paper
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      sx={{
        cursor: "grab",
        minWidth: "80px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        bgcolor: "background.paper",
        color: "text.primary",
        "&:hover": {
          bgcolor: "action.hover",
          borderColor: "primary.main",
        },
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px",
        p: 1,
        transition: "all 0.2s ease",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      }}
      draggable
    >
      <DragIndicatorIcon
        sx={{ color: "text.secondary", fontSize: 20, mb: 0.5 }}
      />
      <Typography variant="caption" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
    </Paper>
  );
};
