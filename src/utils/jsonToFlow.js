// src/utils/jsonToFlow.js
const COLOR_MAP = {
  object: { light: "#e3f2fd", dark: "#3B82F6" },
  array: { light: "#e8f5e9", dark: "#4ADE80" },
  primitive: { light: "#fff3e0", dark: "#F59E0B" },
};

const generateNodeId = (path) =>
  path.replace(/\./g, "_").replace(/\[/g, "_").replace(/\]/g, "_").slice(1);

export const jsonToFlow = (jsonData, isDarkMode) => {
  const nodes = [];
  const edges = [];
  const pathMap = new Map();

  const traverse = (data, parentPath = "$", depth = 0) => {
    const type =
      data === null
        ? "primitive"
        : Array.isArray(data)
        ? "array"
        : typeof data === "object"
        ? "object"
        : "primitive";

    const currentPath = parentPath;
    const nodeId = generateNodeId(currentPath);

    const style = {
      backgroundColor: COLOR_MAP[type][isDarkMode ? "dark" : "light"],
      color: isDarkMode ? "white" : "#1e293b",
      padding: "8px 12px",
      borderRadius: "4px",
      border: `1px solid ${isDarkMode ? "#444" : "#e5e7eb"}`,
    };

    nodes.push({
      id: nodeId,
      type,
      data: {
        path: currentPath,
        value: data,
        key: parentPath.includes("[") ? "index" : parentPath.split(".").pop(),
        nodeStyle: style,
      },
      position: { x: depth * 220, y: nodes.length * 70 },
      style,
    });

    pathMap.set(currentPath, nodeId);

    // Stop recursion for primitives
    if (type === "primitive") return;

    // Objects
    if (type === "object") {
      Object.entries(data).forEach(([key, child], i) => {
        const childPath = `${parentPath}.${key}`;
        traverse(child, childPath, depth + 1);
        const targetId = pathMap.get(childPath);
        if (nodeId && targetId) {
          edges.push({
            id: `${nodeId}_edge_${i}`,
            source: nodeId,
            target: targetId,
            type: "smoothstep",
          });
        }
      });
    }

    // Arrays
    else if (type === "array") {
      data.forEach((child, idx) => {
        const childPath = `${parentPath}[${idx}]`;
        traverse(child, childPath, depth + 1);
        const targetId = pathMap.get(childPath);
        if (nodeId && targetId) {
          edges.push({
            id: `${nodeId}_edge_${idx}`,
            source: nodeId,
            target: targetId,
            type: "smoothstep",
          });
        }
      });
    }
  };

  traverse(jsonData, "$", 0);
  return { nodes, edges, pathMap };
};
