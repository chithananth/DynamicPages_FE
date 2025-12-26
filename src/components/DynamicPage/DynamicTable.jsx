import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { fetchRecords, deleteRecord } from "../../services/api";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";

export default function DynamicTable({
  schema,
  pageName,
  search,
  refresh,
  onEdit,
}) {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords(pageName, search).then((res) => {
      setRecords(res.data || []);
    });
  }, [pageName, search, refresh]);

  // ---------------------------
  // Dynamic columns
  // ---------------------------
  const columns = schema.fields.map((f) => ({
    name: f.name,
    selector: (row) => row[f.name],
    sortable: true,
  }));

  // ---------------------------
  // Action buttons (ICON ONLY)
  // ---------------------------
  if (schema.features.crud) {
    columns.push({
      name: "Actions",
      cell: (row) => (
        <div className="flex gap-2">
          <Button
            variant="success"
            onClick={() => onEdit(row)}
          >
            <FaEdit />
          </Button>

          <Button
            variant="danger"
            onClick={async () => {
              if (window.confirm("Delete this record?")) {
                await deleteRecord(pageName, row.id);
                onEdit(null); // refresh handled by parent
              }
            }}
          >
            <FaTrash />
          </Button>
        </div>
      ),
      ignoreRowClick: true,
    });
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <DataTable
        columns={columns}
        data={records}
        pagination={schema.features.pagination}
        highlightOnHover
        striped
        responsive
        persistTableHead
        noDataComponent="No records found"
      />
    </div>
  );
}
