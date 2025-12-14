// src/nodes/promptNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const PromptNode = ({ id, data }) => {
  const defaultTemplate = "You are a helpful assistant. Context: {{context}}";
  const [template, setTemplate] = useState(data?.template || defaultTemplate);

  const handleFocus = () => {
    if (template === defaultTemplate) {
      setTemplate("");
    }
  };

  return (
    <BaseNode
      id={id}
      label="Prompt Template"
      handles={[
        { type: "target", position: Position.Left, id: "context" },
        { type: "source", position: Position.Right, id: "prompt" },
      ]}
      style={{ height: "auto" }}
    >
      <label>
        Template:
        <textarea
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          onFocus={handleFocus}
          style={{
            width: "100%",
            height: "60px",
            resize: "vertical",
            fontFamily: "monospace",
            fontSize: "12px",
          }}
        />
      </label>
    </BaseNode>
  );
};
