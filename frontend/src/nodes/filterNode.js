// src/nodes/filterNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id, data }) => {
  const [filterText, setFilterText] = useState(data?.filterText || "");

  return (
    <BaseNode
      id={id}
      label="Filter"
      handles={[
        { type: "target", position: Position.Left, id: "input" },
        { type: "source", position: Position.Right, id: "output" },
      ]}
    >
      <label>
        Contains:
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filter criteria..."
        />
      </label>
    </BaseNode>
  );
};
