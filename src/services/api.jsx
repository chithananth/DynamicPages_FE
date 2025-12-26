import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});
export default API;
/* ===============================
   PAGE / SCHEMA
================================ */

export const getSchema = async (pageName) => {
  const res = await API.get(`/schema/${pageName}`);
  return res.data;
};

export const getAllPages = async () => {
  const res = await API.get("/pages");
  return res.data;
};

export const savePage = async (data) => {
  const res = await API.post("/create_page", data);
  return res.data;
};

export const deletePage = async (pageName) => {
  const res = await API.delete(`/pages/${pageName}`);
  return res.data;
};

export const getEditPage = (pageName) =>
  API.get(`/pages/edit/${pageName}`).then(res => res.data);

export const updatePage = (pageName, data) =>
  API.put(`/pages/${pageName}`, data);


/* ===============================
   RECORDS (THIS FIXES YOUR ERROR ✅)
================================ */

export const fetchRecords = async (pageName, search = "", page = 1) => {
  const res = await API.get(`/records/${pageName}`, {
    params: { search, page },
  });
  return res.data;
};

export const createRecord = async (pageName, data) => {
  const res = await API.post(`/records/${pageName}`, data);
  return res.data;
};

export const updateRecord = async (pageName, id, data) => {
  const res = await API.put(`/records/${pageName}/${id}`, data);
  return res.data;
};

export const deleteRecord = async (pageName, id) => {
  const res = await API.delete(`/records/${pageName}/${id}`);
  return res.data;
};

export const importRecords = async (pageName, formData) => {
  const res = await API.post(
    `/import/${pageName}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};
