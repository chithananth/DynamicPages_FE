import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreatePage from "./pages/CreatePage";
import ViewPage from "./pages/ViewPage";
import EditPage from "./pages/EditPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/page/:pageName" element={<ViewPage />} />
          <Route path="/edit/:pageName" element={<EditPage />} />
        </Routes>
      </div>
    </Router>
  );
}
