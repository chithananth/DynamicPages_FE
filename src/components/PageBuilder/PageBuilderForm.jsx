import React, { useState } from "react";
import FieldInputRow from "./FieldInputRow";
import FeatureSelector from "./FeatureSelector";

export default function PageBuilderForm({ onSubmit }) {
  const [pageName, setPageName] = useState("");
  const [fieldCount, setFieldCount] = useState(0);
  const [fields, setFields] = useState([]);
  const [features, setFeatures] = useState({
    pagination: false,
    search: false,
    crud: false,
  });

  const handleFieldCountChange = (count) => {
    setFieldCount(count);
    const temp = [];

    for (let i = 0; i < count; i++) {
      temp.push({ name: "", type: "string", required: false });
    }
    setFields(temp);
  };

  const handleFieldChange = (index, updatedField) => {
    const temp = [...fields];
    temp[index] = updatedField;
    setFields(temp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      pageName,
      fields,
      features,
    });
  };

  return (
    <form
      className="w-full max-w-3xl mx-auto bg-white shadow-md p-6 rounded-xl"
      onSubmit={handleSubmit}
    >
      <h1 className="text-2xl font-bold mb-4">Create New Dynamic Page</h1>

      <label className="block mb-2 font-semibold">Page Name</label>
      <input
        type="text"
        className="w-full border p-2 rounded mb-4"
        value={pageName}
        onChange={(e) => setPageName(e.target.value)}
        required
      />

      <label className="block mb-2 font-semibold">Number of Fields</label>
      <input
        type="number"
        className="w-full border p-2 rounded mb-4"
        value={fieldCount}
        min="1"
        onChange={(e) => handleFieldCountChange(parseInt(e.target.value))}
        required
      />

      {fields.map((field, index) => (
        <FieldInputRow
          key={index}
          index={index}
          field={field}
          onChange={handleFieldChange}
        />
      ))}

      <FeatureSelector features={features} setFeatures={setFeatures} />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 mt-4 rounded-lg hover:bg-blue-700"
      >
        Create Page
      </button>
    </form>
  );
}
