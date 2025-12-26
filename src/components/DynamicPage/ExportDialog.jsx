import React from "react";
import { exportData } from "../../utils/export_utils";

export default function ExportDialog({ open, onClose, pageName }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-80">
        <h3 className="text-lg font-bold mb-4">Export Data</h3>

        <div className="flex flex-col gap-2">
          <button onClick={() => exportData(pageName, "csv")}>CSV</button>
          <button onClick={() => exportData(pageName, "excel")}>Excel</button>
          <button onClick={() => exportData(pageName, "pdf")}>PDF</button>
        </div>

        <button className="mt-4" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
