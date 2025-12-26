import api from "./api";

export const downloadCode = (pageName) => {
  window.location.href = `http://localhost:5000/api/codegen/download/${pageName}`;
};

