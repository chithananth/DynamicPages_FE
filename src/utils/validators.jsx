// Validate Page Name
export const validatePageName = (name) => {
  if (!name) return "Page name is required.";
  if (!/^[a-zA-Z_]+$/.test(name))
    return "Page name must contain only letters and underscores.";
  return null;
};

// Validate fields
export const validateFields = (fields) => {
  for (let f of fields) {
    if (!f.name) return "Field name cannot be empty.";
    if (!/^[a-zA-Z_]+$/.test(f.name))
      return `Invalid field name: ${f.name}`;
  }
  return null;
};

// Validate features (optional)
export const validateFeatures = (features) => {
  return true; // Always valid (customize if needed)
};
