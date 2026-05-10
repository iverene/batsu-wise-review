import { MANUSCRIPT_DATA } from "../data/manuscript";
import { Icon, Icons } from "../components/UI/Icons";

export default function SectionDetail({ sectionName, setPage, dark }) {
  const section = MANUSCRIPT_DATA[sectionName];

  if (!section) return 
  <div className="p-10">Section not found.</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button onClick={() => setPage("chapters")} className="text-[#c72321] font-bold mb-6 flex items-center gap-2">
        <Icon d={Icons.chevronDown} className="rotate-90" size={14} /> Back
      </button>

      <div className={`p-8 rounded-3xl border ${dark ? "bg-gray-800 border-gray-700 text-gray-300" : "bg-white border-gray-100 text-gray-700 shadow-sm"}`}>
        <h2 className="text-3xl font-black mb-4">{sectionName}</h2>
        <div className="w-20 h-1 bg-[#c72321] mb-8 rounded-full" />
        
        {/* Render the JSX stored in our data file */}
        <div className="prose max-w-none">
          {section.content}
        </div>

        {section.image && (
          <img src={section.image} className="mt-8 rounded-xl border w-full" alt={sectionName} />
        )}
      </div>
    </div>
  );
}