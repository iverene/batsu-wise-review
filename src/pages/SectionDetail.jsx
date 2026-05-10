import { Icon, Icons } from "../components/UI/Icons";

// Sample content - In a real app, you might fetch this from Supabase or a JSON file
const SECTION_CONTENT = {
  "Introduction": "This section introduces the core concept of the study...",
  "Problem Statement": "Detailed analysis of the specific problems the capstone aims to solve...",
  "Significance": "Explains the benefits for the end-users and the institution...",
  // Add other section summaries here
};

export default function SectionDetail({ sectionName, setPage, dark }) {
  const content = SECTION_CONTENT[sectionName] || "Summary content for this section is currently being prepared.";

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button 
        onClick={() => setPage("chapters")}
        className="flex items-center gap-2 text-sm font-bold text-[#c72321] mb-6 hover:underline"
      >
        <Icon d={Icons.chevronDown} className="rotate-90" size={14} />
        Back to Chapters
      </button>

      <div className={`p-8 rounded-3xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100 shadow-sm"}`}>
        <h2 className={`text-3xl font-black mb-4 ${dark ? "text-white" : "text-gray-900"}`}>{sectionName}</h2>
        <div className="w-20 h-1 bg-[#c72321] mb-8 rounded-full" />
        
        <div className={`leading-relaxed whitespace-pre-wrap ${dark ? "text-gray-300" : "text-gray-700"}`}>
          {content}
        </div>
      </div>
    </div>
  );
}