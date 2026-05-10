import { useState } from "react";
import Sidebar from "./components/Layout/Sidebar";
import Navbar from "./components/Layout/Navbar";
import Chapters from "./pages/Chapters";
import SectionDetail from "./pages/SectionDetail";
import QA from "./pages/QA";
import Links from "./pages/Resources";

export default function App() {
  const [page, setPage] = useState("chapters");
  const [dark, setDark] = useState(false);
  const [collapsed, setCollapsed] = useState(true);
  const [selectedSection, setSelectedSection] = useState(null);

  return (
    <div
      className={`min-h-screen flex ${dark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <Sidebar
        page={page}
        setPage={setPage}
        dark={dark}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />
      <div className="flex-1 flex flex-col">
        <Navbar page={page} dark={dark} setDark={setDark} setCollapsed={setCollapsed} />
        <main className="flex-1 w-full overflow-y-auto">
          {page === "chapters" && (
            <Chapters
              dark={dark}
              setPage={setPage}
              setSelectedSection={setSelectedSection}
            />
          )}

          {page === "section-detail" && (
            <SectionDetail
              sectionName={selectedSection}
              setPage={setPage}
              dark={dark}
            />
          )}
          {page === "qa" && <QA dark={dark} />}
          {page === "links" && <Links dark={dark} />}
        </main>
      </div>
    </div>
  );
}
