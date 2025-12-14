// src/nodes/BaseNode.js
import { Handle } from "reactflow";
import { Card, CardContent, Typography, Box } from "@mui/material";

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  return (
    <Card
      sx={{
        minWidth: 200,
        height: "auto",
        border: "1px solid",
        borderColor: "primary.main",
        bgcolor: "background.paper",
        boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
        borderRadius: 2,
        ...style,
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={{
            ...handle.style,
            width: 8,
            height: 8,
            background: "#d05ce3", // Light purple handle
            border: "1px solid #fff",
          }}
        />
      ))}
      <Box
        sx={{
          bgcolor: "primary.dark",
          p: 1,
          borderBottom: "1px solid",
          borderColor: "primary.main",
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{ color: "white", fontWeight: "bold" }}
        >
          {label}
        </Typography>
      </Box>
      <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {children}
        </Box>
      </CardContent>
    </Card>
  );
};
