import React, { useEffect, useState } from "react";
import { createRecord, updateRecord } from "../../services/api";

export default function RecordModal({
  open,
  onClose,
  schema,
  pageName,
  initialData,
  onSuccess,
}) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setFormData(initialData || {});
  }, [initialData]);

  if (!open) return null;

  const handleChange = (key, value, type) => {
    let finalValue = value;

    // ✅ FIX: prevent NaN
    if (type === "int") {
      finalValue = value === "" ? "" : parseInt(value, 10);
    }
    if (type === "float") {
      finalValue = value === "" ? "" : parseFloat(value);
    }

    setFormData((p) => ({ ...p, [key]: finalValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (formData.id) {
        await updateRecord(pageName, formData.id, formData);
        alert("Record updated");
        setFormData({});
      } else {
        await createRecord(pageName, formData);
        alert("Record created");
        setFormData({});
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Error saving record");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">
          {formData.id ? "Edit Record" : "Add Record"}
        </h2>

        <form onSubmit={handleSubmit}>
          {schema.fields.map((f) => {
            const value =
              formData[f.name] === undefined || formData[f.name] === null
                ? ""
                : String(formData[f.name]); // ✅ FIX

            return (
              <div key={f.name} className="mb-3">
                <label className="block mb-1 capitalize">{f.name}</label>
                <input
                  type={f.type === "int" || f.type === "float" ? "number" : "text"}
                  className="w-full border p-2 rounded"
                  value={value}
                  required={f.required}
                  onChange={(e) =>
                    handleChange(f.name, e.target.value, f.type)
                  }
                />
              </div>
            );
          })}

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}