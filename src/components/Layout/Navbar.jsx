import { Icon, Icons } from "../UI/Icons";

const NAV_ITEMS = [
  { id: "chapters", label: "Chapter Summaries", icon: Icons.book },
  { id: "qa", label: "Questions & Answers", icon: Icons.help },
  { id: "links", label: "Important Links", icon: Icons.link },
];

export default function TopBar({ page, dark, setDark, setCollapsed }) { // Added setCollapsed prop
  const label = NAV_ITEMS.find(n => n.id === page)?.label || "Summary";
  
  return (
    <header className={`sticky top-0 z-20 flex items-center justify-between px-4 lg:px-6 py-4 border-b ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"}`}>
      <div className="flex items-center gap-3">
        {/* MOBILE MENU BUTTON: Only shows on small screens */}
        <button 
          onClick={() => setCollapsed(false)} 
          className={`lg:hidden p-2 rounded-lg ${dark ? "text-gray-400 hover:bg-gray-800" : "text-gray-500 hover:bg-gray-50"}`}
        >
          <Icon d={Icons.menu} size={20} />
        </button>

        <div>
          <h1 className={`text-lg font-bold leading-none ${dark ? "text-white" : "text-gray-900"}`}>{label}</h1>
          <p className={`text-[10px] mt-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>BATSU-WISE · Capstone Defense Review</p>
        </div>
      </div>

      <button onClick={() => setDark(d => !d)} className={`p-2 rounded-xl border transition-all ${dark ? "border-gray-700 text-gray-400 hover:text-yellow-400" : "border-gray-200 text-gray-500 hover:text-gray-900"}`}>
        <Icon d={dark ? Icons.sun : Icons.moon} size={18} />
      </button>
    </header>
  );
}