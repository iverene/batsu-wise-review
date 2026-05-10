import { MANUSCRIPT_DATA } from "../data/manuscript";
import { Icon, Icons } from "../components/UI/Icons";

export default function SectionDetail({ sectionName, setPage, dark }) {
  const section = MANUSCRIPT_DATA[sectionName];

  // 1. Guard clause if section is missing
  if (!section) {
    return <div className="p-10 text-center">Section "{sectionName}" not found.</div>;
  }

  // 2. Define the helper function INSIDE the component so it has access to props
  const renderContent = () => {
    if (section.isParent) {
      return (
        <div className="space-y-8">
          <p className={`italic opacity-70 border-l-4 border-[#c72321] pl-4 ${dark ? "text-gray-400" : "text-gray-600"}`}>
            {section.summary}
          </p>
          
          {section.subSections.map((sub, index) => (
            <div 
              key={index} 
              className={`p-6 rounded-2xl border transition-all ${
                dark ? "bg-gray-900/40 border-gray-700" : "bg-gray-50 border-gray-200 shadow-sm"
              }`}
            >
              <h3 className="text-xl font-bold mb-3 text-[#c72321]">
                {index + 1}. {sub.title}
              </h3>
              <div className={`text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-700"}`}>
                {sub.content}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Fallback for regular sections (no sub-sections)
    return <div className="prose max-w-none dark:prose-invert">{section.content}</div>;
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Back Button */}
      <button 
        onClick={() => setPage("chapters")} 
        className="text-[#c72321] font-bold mb-6 flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <Icon d={Icons.chevronDown} className="rotate-90" size={14} /> Back
      </button>

      {/* Main Container */}
      <div className={`p-8 rounded-3xl border ${
        dark ? "bg-gray-800 border-gray-700 text-gray-300" : "bg-white border-gray-100 text-gray-700 shadow-sm"
      }`}>
        <h2 className={`text-3xl font-black mb-4 ${dark ? "text-white" : "text-gray-900"}`}>
          {sectionName}
        </h2>
        <div className="w-20 h-1 bg-[#c72321] mb-8 rounded-full" />
        
        {/* 3. Call the helper function here */}
        <div className="min-h-[200px]">
          {renderContent()}
        </div>

        {/* Global Image (optional, if provided at the parent level) */}
        {section.image && (
          <div className="mt-10 pt-10 border-t border-gray-100 dark:border-gray-700">
             <img 
               src={section.image} 
               className="rounded-xl border w-full shadow-lg" 
               alt={sectionName} 
             />
          </div>
        )}
      </div>
    </div>
  );
}