import React from "react";

export default function FieldInputRow({ index, field, onChange, disableType }) {

  const updateField = (key, value) => {
    onChange(index, {
      ...field,
      [key]: value,
      // 🔑 NEVER overwrite originalName
      originalName: field.originalName,
    });
  };

  return (
    <div className="border p-4 rounded-lg mb-3 bg-gray-50">
      <h3 className="font-semibold mb-2">Field {index + 1}</h3>

      <label className="block mb-1">Field Name</label>
      <input
        type="text"
        className="w-full border p-2 rounded mb-2"
        value={field.name}
        onChange={(e) => updateField("name", e.target.value)}
      />

      <label className="block mb-1">Data Type</label>
      <select
        className="w-full border p-2 rounded mb-2"
        value={field.type}
        disabled={disableType}
        onChange={(e) => updateField("type", e.target.value)}
      >
        {/* ✅ MATCH BACKEND EXACTLY */}
        <option value="string">String</option>
        <option value="int">Integer</option>
        <option value="float">Float</option>
        <option value="text">Text</option>
        <option value="bool">Boolean</option>
        <option value="datetime">DateTime</option>
      </select>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => updateField("required", e.target.checked)}
        />
        Required
      </label>
    </div>
  );
}
