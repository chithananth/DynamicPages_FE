// Convert first letter to uppercase
export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Remove special characters for field names
export const cleanFieldName = (text) => {
  return text.replace(/[^a-zA-Z0-9_]/g, "").toLowerCase();
};

// Check if a value is empty
export const isEmpty = (value) => {
  return value === null || value === undefined || value === "";
};
