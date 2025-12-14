// toolbar.js

import { DraggableNode } from "./draggableNode";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { SubmitButton } from "./submit";

export const PipelineToolbar = () => {
  return (
    <Box
      sx={{
        p: 2,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="transform" label="Transform" />
        <DraggableNode type="filter" label="Filter" />
        <DraggableNode type="prompt" label="Prompt" />
        <DraggableNode type="code" label="Code" />
        <DraggableNode type="note" label="Note" />
      </Box>
      <Box>
        <SubmitButton />
      </Box>
    </Box>
  );
};
