import * as XLSX from "xlsx";

export const downloadImportFormat = (schema) => {
  const headers = schema.fields.map(f => f.name);

  const worksheet = XLSX.utils.aoa_to_sheet([headers]);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Import");

  XLSX.writeFile(
    workbook,
    `${schema.pageName}_import_format.xlsx`
  );
};
