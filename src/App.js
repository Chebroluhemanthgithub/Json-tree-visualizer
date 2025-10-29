// src/App.jsx
import React, { useState } from "react";
import { ReactFlowProvider } from "reactflow";
import JsonInput from "./components/JsonInput";
import SearchBar from "./components/SearchBar";
import TreeVisualizer from "./components/TreeVisualizer";
import Tooltip from "./components/Tooltip";

function App() {
  const [jsonData, setJsonData] = useState(null);
  const [searchPath, setSearchPath] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");

  // ✅ Handle JSON parsing
  const handleParse = (parsedData) => {
    setJsonData(parsedData);
    setError("");
  };

  // ✅ Handle search path
  const handleSearch = (path) => {
    setSearchPath(path);
    setError("");
  };

  // ✅ Copy path to clipboard
  const handleNodeClick = (node) => {
    navigator.clipboard
      .writeText(node.data.path)
      .then(() => alert(`Copied path: ${node.data.path}`))
      .catch((err) => console.error("Copy failed:", err));
  };

  return (
    <div
      className={`p-6 max-w-7xl mx-auto transition-colors duration-300 ${
        isDarkMode ? "dark bg-gray-900" : "bg-white"
      }`}
    >
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        JSON Tree Visualizer
      </h1>

      {/* 🌙 Dark Mode Toggle */}
      <div className="mb-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg border hover:scale-105 transition"
        >
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* 🧩 JSON Input */}
      <JsonInput onParse={handleParse} onError={setError} error={error} />

      {/* 🔍 Search Bar */}
      <SearchBar onSearch={handleSearch} error={error} />

      {/* 🌳 React Flow Tree Visualizer */}
      <ReactFlowProvider>
        <TreeVisualizer
          jsonData={jsonData}
          searchPath={searchPath}
          isDarkMode={isDarkMode}
          onNodeClick={handleNodeClick}
          onHoverChange={(node, pos) => {
            setHoveredNode(node);
            setHoverPos(pos);
          }}
          hoveredNode={hoveredNode}
          hoverPos={hoverPos}
        />
      </ReactFlowProvider>

      {/* 💬 Tooltip */}
      {hoveredNode && (
        <Tooltip position={hoverPos}>
          <strong>{hoveredNode.data.path}</strong>
          <br />
          <pre className="whitespace-pre-wrap break-all text-xs mt-1">
            {JSON.stringify(hoveredNode.data.value, null, 2)}
          </pre>
        </Tooltip>
      )}
    </div>
  );
}

export default App;
