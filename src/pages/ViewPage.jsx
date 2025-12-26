import { useParams } from "react-router-dom";
import PageRenderer from "../components/DynamicPage/PageRenderer";

export default function ViewPage() {
  const { pageName } = useParams();

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <PageRenderer pageName={pageName} />
    </div>
  );
}
