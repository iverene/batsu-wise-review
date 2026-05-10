import Accordion from "../components/Shared/Accordion";

const CHAPTERS = [
  { id: 1, title: "Introduction", icon: "📖", sections: ["Background of the Study", "Objectives of the Study", "Scope and Delimitations", "Significance of the Study", "Definition of Terms"] },
  { id: 2, title: "Literature Review", icon: "📚", sections: ["Related Systems", "Related Technologies", "Conceptual Framework"] },
  { id: 3, title: "Methodology", icon: "🔬", sections: ["Research Design", "Client Requirements Analysis", "System Architecture", "AI Integration Design", "Development Tools and Technologies", "Implementation Procedure", "Testing and Evaluation", "Evaluation Methods", "Ethical Considerations"] },
];

export default function Chapters({ dark, setPage, setSelectedSection }) {
  const handleSectionClick = (sectionName) => {
    setSelectedSection(sectionName); // Save which section was clicked
    setPage("section-detail");      // Redirect to the detail page
  };

  return (
    <div className="p-6 max-w-4xl mx-auto flex flex-col gap-4">
      {CHAPTERS.map(ch => (
        <Accordion key={ch.id} title={ch.title} icon={ch.icon} badge={`Chapter ${ch.id}`} dark={dark}>
          <div className="grid grid-cols-1 gap-2">
            {ch.sections.map(s => (
              <button 
                key={s} 
                onClick={() => handleSectionClick(s)}
                className={`text-left p-3 rounded-xl border transition-all hover:pl-5 hover:border-[#c72321] hover:text-[#c72321] ${
                  dark ? "border-gray-700 bg-gray-900/50 text-gray-300" : "border-gray-100 bg-gray-50 text-gray-600"
                }`}
              >
                <span className="text-xs font-bold mr-2 opacity-50">→</span>
                {s}
              </button>
            ))}
          </div>
        </Accordion>
      ))}
    </div>
  );
}