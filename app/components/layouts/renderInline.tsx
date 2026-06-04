import React from "react";

/**
 * Renders a string with simple inline markup:
 *   __text__  →  highlight (color configurable)
 *   **text**  →  <strong>text</strong>
 *   _text_    →  <em>text</em>
 *   \n        →  <br />
 */
export function renderInline(text: string, highlightColor?: string): React.ReactNode {
  const color = highlightColor ?? "rgba(80, 140, 70, 0.22)";
  const pattern = /(__.*?__|_.*?_|\*\*.*?\*\*)/g;
  const parts = text.split(pattern);
  const result: React.ReactNode[] = [];

  parts.forEach((part, i) => {
    if (part.startsWith("__") && part.endsWith("__")) {
      result.push(
        <mark
          key={i}
          style={{
            background: color,
            color: "inherit",
            padding: "0 3px",
            borderRadius: "2px",
          }}
        >
          {part.slice(2, -2)}
        </mark>
      );
    } else if (part.startsWith("**") && part.endsWith("**")) {
      result.push(<strong key={i}>{part.slice(2, -2)}</strong>);
    } else if (part.startsWith("_") && part.endsWith("_")) {
      result.push(<em key={i}>{part.slice(1, -1)}</em>);
    } else {
      const lines = part.split("\n");
      lines.forEach((line, j) => {
        if (j > 0) result.push(<br key={`${i}-br-${j}`} />);
        if (line) result.push(line);
      });
    }
  });

  return result;
}

/** Returns highlight color based on page number */
export function highlightColorForPage(pageNumber?: number): string {
  if (pageNumber !== undefined && pageNumber >= 5 && pageNumber <= 7)
    return "rgba(230, 110, 40, 0.22)";
  if (pageNumber !== undefined && pageNumber >= 8 && pageNumber <= 9)
    return "rgba(240, 200, 50, 0.32)";
  return "rgba(80, 140, 70, 0.22)";
}
