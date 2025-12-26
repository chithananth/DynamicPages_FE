  import React from "react";

  export default function FeatureSelector({ features, setFeatures }) {
    const toggle = (key) => {
      setFeatures({ ...features, [key]: !features[key] });
    };

    return (
      <div className="border p-4 rounded-xl bg-gray-100 mb-4">
        <h2 className="font-bold text-lg mb-2">Select Features</h2>

        {Object.keys(features).map((key) => (
          <div key={key} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={features[key]}
              onChange={() => toggle(key)}
              className="mr-2"
            />
            <label className="capitalize">{key}</label>
          </div>
        ))}
      </div>
    );
  }
