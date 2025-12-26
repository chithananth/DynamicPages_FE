import axios from "../services/api";

export const exportData = async (pageName, type) => {
  const res = await axios.get(`/exports/${pageName}/${type}`, {
    responseType: "blob",
  });

  const blob = new Blob([res.data]);
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${pageName}.${type}`;
  a.click();

  window.URL.revokeObjectURL(url);
};
