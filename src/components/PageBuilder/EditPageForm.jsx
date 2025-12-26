import { useState } from "react";
import FieldInputRow from "./FieldInputRow";
import FeatureSelector from "./FeatureSelector";

export default function EditPageForm({ initialData, onSubmit }) {
  const [pageName, setPageName] = useState(initialData.pageName);

  const [fields, setFields] = useState(
    initialData.fields.map((f) => ({
      ...f,
      originalName: f.name,
    }))
  );

  const [features, setFeatures] = useState(initialData.features);
  const hasData = initialData.hasData;

  const handleFieldChange = (index, updatedField) => {
    // ⭐ Lock datatype only for existing fields
    if (hasData && fields[index].originalName) {
      updatedField.type = fields[index].type;
    }

    const copy = [...fields];
    copy[index] = updatedField;
    setFields(copy);
  };

  // Remove field
  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const addNewField = () => {
    setFields([
      ...fields,
      {
        name: "",
        type: "string",
        required: false,
        originalName: "",
      },
    ]);
  };

  return (
    <form className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Edit Page</h1>

      <label className="font-semibold">Page Name</label>
      <input
        className="border p-2 w-full mb-4"
        value={pageName}
        onChange={(e) => setPageName(e.target.value)}
      />

      {fields.map((field, index) => (
        <div key={index}>
          <FieldInputRow
            index={index}
            field={field}
            disableType={field.originalName !== ""}
            onChange={handleFieldChange}
          />

          {/* ✅ REMOVE BUTTON WITH CONFIRMATION */}
          <button
            type="button"
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded"
            onClick={() => {
              if (
                window.confirm("Are you sure you want to remove this field?")
              ) {
                removeField(index);
              }
            }}
          >
            Remove
          </button>

          <hr className="my-4" />
        </div>
      ))}

      <button
        type="button"
        className="mb-4 px-3 py-2 bg-blue-600 text-white rounded"
        onClick={addNewField}
      >
        + Add New Field
      </button>

      <FeatureSelector features={features} setFeatures={setFeatures} />

      <button
        type="button"
        onClick={() => onSubmit({ pageName, fields, features })}
        className="w-full bg-green-600 text-white p-3 rounded mt-4"
      >
        Update Page
      </button>
    </form>
  );
}
