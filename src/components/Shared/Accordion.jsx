import { useState } from "react";
import { Icon, Icons } from "../UI/Icons";

export default function Accordion({ title, children, dark, icon, badge }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`rounded-2xl border overflow-hidden transition-all ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} shadow-sm`}>
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center gap-4 p-5 text-left hover:opacity-90 transition-opacity">
        {icon && <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: "#f5e6e6" }}>{icon}</div>}
        <div className="flex-1 min-w-0">
          {badge && <div className="text-xs font-bold uppercase tracking-widest text-[#c72321] mb-1">{badge}</div>}
          <div className={`font-bold text-sm ${dark ? "text-white" : "text-gray-900"}`}>{title}</div>
        </div>
        <Icon d={isOpen ? Icons.chevronUp : Icons.chevronDown} size={18} className={dark ? "text-gray-500" : "text-gray-400"} />
      </button>
      {isOpen && <div className={`border-t ${dark ? "border-gray-700" : "border-gray-100"} p-4`}>{children}</div>}
    </div>
  );
}