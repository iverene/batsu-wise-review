import { Icon, Icons } from "../UI/Icons";
const PRIMARY = "#c72321";

const NAV_ITEMS = [
  { id: "chapters", label: "Chapter Summaries", icon: Icons.book },
  { id: "qa", label: "Questions & Answers", icon: Icons.help },
  { id: "links", label: "Important Links", icon: Icons.link },
];

export default function Sidebar({ page, setPage, dark, collapsed, setCollapsed }) {
  
  // Helper to handle navigation and auto-collapse
  const handleNavigation = (id) => {
    setPage(id);
    setCollapsed(true); // Automatically collapses the sidebar
  };

  return (
    <aside className={`flex flex-col h-screen sticky top-0 transition-all duration-300 ${collapsed ? "w-16" : "w-60"} ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"} border-r z-30 shrink-0`}>
      <div className={`flex items-center gap-3 px-4 py-5 border-b ${dark ? "border-gray-800" : "border-gray-100"}`}>
        {!collapsed && (
          <div>
            <div className="font-black text-sm tracking-tight" style={{ color: PRIMARY }}>BATSU-WISE</div>
            <div className={`text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>Defense Review</div>
          </div>
        )}
        <button onClick={() => setCollapsed(c => !c)} className={`ml-auto ${dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"} transition-colors`}>
          <Icon d={Icons.menu} size={18} />
        </button>
      </div>
      <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const active = page === item.id;
          return (
            <button 
              key={item.id} 
              onClick={() => handleNavigation(item.id)} // Use the helper here
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 w-full text-left group ${active ? "text-white shadow-md" : dark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
              style={active ? { background: PRIMARY } : {}}>
              <Icon d={item.icon} size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60" />}
            </button>
          );
        })}
      </nav>
      {!collapsed && (
        <div className={`p-4 border-t ${dark ? "border-gray-800 text-gray-500" : "border-gray-100 text-gray-400"} text-xs`}>
          Capstone Defense Platform
        </div>
      )}
    </aside>
  );
}