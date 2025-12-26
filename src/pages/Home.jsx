import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DataTable from "react-data-table-component";
import { FaEye, FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import { getAllPages, deletePage } from "../services/api";
import Button from "../components/UI/Button";
import {downloadCode} from "../services/codegenApi";

export default function Home() {
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const loadPages = async () => {
    const data = await getAllPages();
    setPages(data || []);
  };

  useEffect(() => {
    loadPages();
  }, []);

  const handleDelete = async (pageName) => {
    if (!window.confirm("Delete this page permanently?")) return;
    await deletePage(pageName);
    loadPages();
  };

  const filteredPages = pages.filter((p) =>
    p.pageName.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      name: "Page Name",
      selector: (row) => row.pageName,
      sortable: true,
    },
    {
      name: "Features",
      cell: (row) =>
        Object.keys(row.features || {})
          .filter((k) => row.features[k])
          .join(", "),
    },
    {
      name: "Created At",
      selector: (row) => new Date(row.createdAt).toLocaleString(),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex gap-2">
          <Button onClick={() => navigate(`/page/${row.pageName}`)}>
            <FaEye />
          </Button>
          <Button
            variant="success"
            onClick={() => navigate(`/edit/${row.pageName}`)}
          >
            <FaEdit />
          </Button>
          <Button variant="danger" onClick={() => handleDelete(row.pageName)}>
            <FaTrash />
          </Button>
          <button
            onClick={() => downloadCode(row.pageName)}
            className="ml-2 bg-purple-600 text-white px-3 py-1 rounded"
          >
            Download Code
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between mb-4">
        <Link to="/create">
          <Button>
            <FaPlus className="mr-2" /> Create Page
          </Button>
        </Link>

        <input
          className="border px-3 py-2 rounded w-64"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredPages}
        pagination
        highlightOnHover
        striped
      />
    </div>
  );
}
