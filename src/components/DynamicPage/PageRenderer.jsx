import React, { useEffect, useState } from "react";
import { getSchema } from "../../services/api";
import DynamicTable from "./DynamicTable";
import RecordModal from "./RecordModal";
import ImportDialog from "./ImportDialog";
import ExportDialog from "./ExportDialog";
import Button from "../UI/Button";
import { downloadImportFormat } from "../../utils/importUtils";

export default function PageRenderer({ pageName }) {
  const [schema, setSchema] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [openImport, setOpenImport] = useState(false);
  const [openExport, setOpenExport] = useState(false);

  useEffect(() => {
    getSchema(pageName).then(setSchema);
  }, [pageName]);

  if (!schema) return <p className="p-4">Loading...</p>;

  const features = schema.features || {};

  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold text-center mb-9">
        {schema.pageName}
      </h1>

      {/* ACTION BAR */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2">

          {/* CRUD → feature based */}
          {features.crud && (
            <Button
              variant="primary"
              onClick={() => {
                setEditData(null);
                setOpenModal(true);
              }}
            >
              + Add Record
            </Button>
          )}

          {/* ALWAYS VISIBLE */}
          <Button
            variant="secondary"
            onClick={() => downloadImportFormat(schema)}
          >
            Download Format
          </Button>

          <Button variant="success" onClick={() => setOpenImport(true)}>
            Import
          </Button>

          <Button variant="danger" onClick={() => setOpenExport(true)}>
            Export
          </Button>
        </div>

        {/* SEARCH → feature based */}
        {features.search && (
          <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-2 rounded w-64"
            onChange={(e) => setSearch(e.target.value)}
          />
        )}
      </div>

      <DynamicTable
        schema={schema}
        pageName={pageName}
        search={features.search ? search : ""}
        refresh={refresh}
        onEdit={(row) => {
          if (features.crud && row) {
            setEditData(row);
            setOpenModal(true);
          }
          setRefresh((r) => r + 1);
        }}
      />

      {/* CRUD MODAL → feature based */}
      {features.crud && (
        <RecordModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          schema={schema}
          pageName={pageName}
          initialData={editData}
          onSuccess={() => setRefresh((r) => r + 1)}
        />
      )}

      {/* ALWAYS AVAILABLE */}
      <ImportDialog
        open={openImport}
        onClose={() => setOpenImport(false)}
        pageName={pageName}
        onSuccess={() => setRefresh((r) => r + 1)}
      />

      <ExportDialog
        open={openExport}
        onClose={() => setOpenExport(false)}
        pageName={pageName}
      />
    </div>
  );
}