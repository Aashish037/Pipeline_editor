// src/nodes/noteNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const NoteNode = ({ id, data }) => {
  const defaultNote = "Write a note...";
  const [note, setNote] = useState(data?.note || defaultNote);

  const handleFocus = () => {
    if (note === defaultNote) {
      setNote("");
    }
  };

  return (
    <BaseNode
      id={id}
      label="Note"
      style={{ backgroundColor: "#fff9c4", height: "auto", minHeight: "80px" }}
    >
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onFocus={handleFocus}
        style={{
          width: "100%",
          height: "60px",
          resize: "none",
          border: "none",
          background: "transparent",
        }}
      />
    </BaseNode>
  );
};
