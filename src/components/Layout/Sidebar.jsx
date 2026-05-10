import { Icon, Icons } from "../UI/Icons";
const PRIMARY = "#c72321";

const NAV_ITEMS = [
  { id: "chapters", label: "Chapter Summaries", icon: Icons.book },
  { id: "qa", label: "Questions & Answers", icon: Icons.help },
  { id: "links", label: "Important Links", icon: Icons.link },
];

export default function Sidebar({ page, setPage, dark, collapsed, setCollapsed }) {
  
  const handleNavigation = (id) => {
    setPage(id);
    // Always collapse on mobile after clicking
    if (window.innerWidth < 1024) setCollapsed(true);
  };

  return (
    <>
      {/* Background Overlay for Mobile */}
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 lg:hidden ${collapsed ? "opacity-0 pointer-events-none" : "opacity-100"}`} 
        onClick={() => setCollapsed(true)} 
      />

      <aside className={`
        flex flex-col h-screen fixed lg:sticky top-0 left-0 z-50 transition-all duration-300
        ${collapsed ? "-translate-x-full lg:translate-x-0 lg:w-20" : "translate-x-0 w-64"}
        ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"} 
        border-r shrink-0
      `}>
        <div className={`flex items-center justify-between px-4 py-6 border-b ${dark ? "border-gray-800" : "border-gray-100"}`}>
          <div className={`${collapsed && "lg:hidden"}`}>
            <div className="font-black text-sm tracking-tight" style={{ color: PRIMARY }}>BATSU-WISE</div>
            <div className={`text-[10px] ${dark ? "text-gray-500" : "text-gray-400"}`}>Defense Review</div>
          </div>
          
          {/* Collapse/Close Toggle */}
          <button onClick={() => setCollapsed(!collapsed)} className={`${dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"}`}>
            <Icon d={collapsed ? Icons.menu : Icons.close} size={18} />
          </button>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-2 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const active = page === item.id;
            return (
              <button 
                key={item.id} 
                onClick={() => handleNavigation(item.id)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 w-full group ${active ? "text-white shadow-lg" : dark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
                style={active ? { background: PRIMARY } : {}}>
                <Icon d={item.icon} size={20} className="shrink-0" />
                <span className={`truncate ${collapsed && "lg:hidden"}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}