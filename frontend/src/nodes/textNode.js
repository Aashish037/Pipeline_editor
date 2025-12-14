// textNode.js

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const defaultText = "{{input}}";
  const [currText, setCurrText] = useState(data?.text || defaultText);
  const [handles, setHandles] = useState([]);
  const [nodeWidth, setNodeWidth] = useState(200);

  const textareaRef = useRef(null);
  const measureRef = useRef(null);

  // Regex to find variables
  const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

  // Handle extraction
  useEffect(() => {
    const matches = [...currText.matchAll(variableRegex)];
    const variables = [...new Set(matches.map((m) => m[1]))];

    console.log("Extracted variables:", variables);

    const newHandles = variables.map((variable, index) => ({
      type: "target",
      position: Position.Left,
      id: variable,
      style: { top: `${index * 30 + 80}px` },
    }));

    newHandles.push({ type: "source", position: Position.Right, id: "output" });
    setHandles(newHandles);
  }, [currText]);

  // Auto-resize logic
  useLayoutEffect(() => {
    if (measureRef.current) {
      // Calculate width based on the hidden div that doesn't wrap text
      const newWidth = Math.max(200, measureRef.current.offsetWidth + 30);
      setNodeWidth(newWidth);
    }

    if (textareaRef.current) {
      // Calculate height
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    console.log("Text updated:", e.target.value);
  };

  const handleFocus = () => {
    if (currText === defaultText) {
      setCurrText("");
    }
  };

  return (
    <BaseNode
      id={id}
      label="Text"
      handles={handles}
      style={{
        width: nodeWidth,
        height: "auto",
        transition: "width 0.1s ease",
      }}
    >
      <label style={{ display: "block", width: "100%" }}>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          onFocus={handleFocus}
          rows={1}
          style={{
            width: "100%",
            minHeight: "40px",
            resize: "none",
            overflow: "hidden",
            fontFamily: "monospace",
            fontSize: "12px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "4px",
            lineHeight: "1.5",
            whiteSpace: "pre-wrap",
          }}
        />
      </label>

      {/* Hidden element for measuring width */}
      <div
        ref={measureRef}
        style={{
          position: "absolute",
          visibility: "hidden",
          height: "auto",
          width: "auto",
          whiteSpace: "pre", // No wrap to measure full width
          fontFamily: "monospace",
          fontSize: "12px",
          padding: "4px",
          border: "1px solid #ccc",
          lineHeight: "1.5",
          boxSizing: "border-box",
        }}
      >
        {currText}
      </div>
    </BaseNode>
  );
};
