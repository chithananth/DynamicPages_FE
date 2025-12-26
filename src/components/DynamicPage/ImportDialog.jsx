import React, { useState } from "react";
import Button from "../UI/Button";
import { importRecords } from "../../services/api";

export default function ImportDialog({ open, onClose, pageName, onSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleImport = async () => {
    if (!file) return alert("Select a file");

    if (!window.confirm("Import data? Existing data will NOT be removed.")) {
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    await importRecords(pageName, formData);
    setLoading(false);

    onSuccess();
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Import CSV / Excel</h3>

        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <div style={{ marginTop: "10px" }}>
          <Button onClick={handleImport} disabled={loading}>
            Import
          </Button>
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
