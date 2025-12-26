import CreatePageForm from "../components/PageBuilder/PageBuilderForm";
import { savePage } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await savePage(data);
    alert("Page created successfully");
    navigate("/");
  };

  return (
    <div className="p-6">
      <CreatePageForm onSubmit={handleSubmit} />
    </div>
  );
}
