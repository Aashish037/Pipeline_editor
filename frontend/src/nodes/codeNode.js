// src/nodes/codeNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const CodeNode = ({ id, data }) => {
  const defaultCode = "return input;";
  const [code, setCode] = useState(data?.code || defaultCode);

  const handleFocus = () => {
    if (code === defaultCode) {
      setCode("");
    }
  };

  return (
    <BaseNode
      id={id}
      label="Code Execution"
      handles={[
        { type: "target", position: Position.Left, id: "input" },
        { type: "source", position: Position.Right, id: "output" },
      ]}
      style={{ height: "auto" }}
    >
      <label>
        Script:
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onFocus={handleFocus}
          style={{
            width: "100%",
            height: "60px",
            resize: "vertical",
            fontFamily: "monospace",
            fontSize: "12px",
            backgroundColor: "#f5f5f5",
          }}
        />
      </label>
    </BaseNode>
  );
};
