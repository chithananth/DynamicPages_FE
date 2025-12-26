import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EditPageForm from "../components/PageBuilder/EditPageForm";
import { getEditPage, updatePage } from "../services/api";

export default function EditPage() {
  const { pageName } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    getEditPage(pageName).then(setData);
  }, [pageName]);

  const handleSubmit = async (formData) => {
    await updatePage(pageName, formData);
    alert("Page updated");
    navigate("/");
  };

  if (!data) return <div>Loading...</div>;

  return <EditPageForm initialData={data} onSubmit={handleSubmit} />;
}
