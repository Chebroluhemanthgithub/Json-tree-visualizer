// src/components/TreeVisualizer.jsx
import React, { useState, useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import { jsonToFlow } from "../utils/jsonToFlow";
import { parseJsonPath } from "../utils/pathParser";
import Tooltip from "./Tooltip";

// node components
const ObjectNode = ({ data }) => (
  <div style={data.nodeStyle}>
    <strong>{data.key}</strong>: Object
  </div>
);

const ArrayNode = ({ data }) => (
  <div style={data.nodeStyle}>
    <strong>{data.key}</strong>: Array
  </div>
);

const PrimitiveNode = ({ data }) => (
  <div style={data.nodeStyle}>
    <strong>{data.key}</strong>: {String(data.value)}
  </div>
);

const nodeTypes = {
  object: ObjectNode,
  array: ArrayNode,
  primitive: PrimitiveNode,
};

export default function TreeVisualizer({
  jsonData,
  searchPath,
  isDarkMode,
  onNodeClick,
  onHoverChange,
  hoveredNode,
  hoverPos,
}) {
  const [highlightedId, setHighlightedId] = useState(null);
  const { setCenter } = useReactFlow();

  const { nodes, edges, pathMap } = jsonData
    ? jsonToFlow(jsonData, isDarkMode)
    : { nodes: [], edges: [], pathMap: new Map() };

  useEffect(() => {
    if (!searchPath || !jsonData) return;

    const segments = parseJsonPath(searchPath);
    let currentPath = "$";
    let currentData = jsonData;

    for (const seg of segments) {
      currentPath += seg.type === "key" ? `.${seg.value}` : `[${seg.value}]`;
      if (seg.type === "key") currentData = currentData?.[seg.value];
      else {
        const idx = parseInt(seg.value, 10);
        currentData = Array.isArray(currentData) ? currentData[idx] : undefined;
      }
      if (currentData === undefined) return;
    }

    const nodeId = pathMap.get(currentPath);
    if (nodeId) {
      setHighlightedId(nodeId);
      const node = nodes.find((n) => n.id === nodeId);
      if (node) setCenter(node.position.x, node.position.y, { zoom: 1.5 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchPath]);

  const styledNodes = nodes.map((node) => ({
    ...node,
    style: {
      ...node.style,
      backgroundColor:
        highlightedId === node.id
          ? isDarkMode
            ? "#FF4444"
            : "#FF9999"
          : node.style.backgroundColor,
    },
  }));

  return (
    <div className="flex-1 relative w-full h-[80vh] border border-gray-200 rounded-lg overflow-hidden">
      <ReactFlow
        nodes={styledNodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => onNodeClick(node)}
        // pass event coordinates for tooltip positioning
        onNodeMouseEnter={(event, node) =>
          onHoverChange(node, { x: event.clientX, y: event.clientY })
        }
        onNodeMouseLeave={() => onHoverChange(null)}
        fitView
        panOnDrag
        zoomOnScroll
        // small performance option (optional)
        proOptions={{ hideAttribution: true }}
      >
        <MiniMap />
        <Controls />
        <Background color={isDarkMode ? "#1a1a1a" : "#f8f9fa"} gap={16} />
      </ReactFlow>

      {hoveredNode && (
        <Tooltip position={hoverPos}>
          <strong>Path:</strong> {hoveredNode.data.path}
          <br />
          <strong>Value:</strong> {JSON.stringify(hoveredNode.data.value, null, 2)}
        </Tooltip>
      )}
    </div>
  );
}
