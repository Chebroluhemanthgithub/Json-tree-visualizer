// src/components/JsonInput.jsx
import React, { useState } from "react";

export default function JsonInput({ onParse, onError, error }) {
  const [jsonText, setJsonText] = useState(`{
  "user": {
    "name": "John Doe",
    "age": 30,
    "address": {
      "city": "New York",
      "country": "USA"
    },
    "items": [{"name": "item1"}, {"name": "item2"}]
  }
}`);

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonText);
      onParse(parsed);
      onError("");
    } catch (err) {
      onError(err.message);
    }
  };

  return (
    <div className="mb-6">
      <h2 className="text-lg font-medium mb-2">JSON Input</h2>
      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        className="w-full h-40 p-3 border rounded-lg focus:outline-none"
        placeholder="Paste your JSON here..."
      />
      {error && (
        <div className="mt-2 text-sm text-red-500">
          Invalid JSON: {error}
        </div>
      )}
      <button
        onClick={handleVisualize}
        className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Generate Tree
      </button>
    </div>
  );
}
