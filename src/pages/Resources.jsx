import React from 'react';

const Resources = ({ dark }) => {
  const links = [
    {
      title: "Google Drive",
      description: "Root repository for all digital assets, documents, and references.",
      url: "https://drive.google.com/drive/folders/1HzMsC2AWrEyZSc9zbAirXOjCDe_TNsGW?usp=drive_link",
      category: "Storage",
      color: "#4285F4" // Google Blue
    },
    {
      title: "Manuscript",
      description: "Comprehensive technical documentation covering Chapters 1 to 3.",
      url: "https://docs.google.com/document/d/1fmhbGUHrIwljVAZzIkH0lkYydlyiET46NioQ72FVPss/edit?usp=sharing",
      category: "Documentation",
      color: "#DB4437" // BatStateU Red
    },
    {
      title: "References",
      description: "APA-formatted bibliography of related literature and technical studies.",
      url: "https://docs.google.com/spreadsheets/d/1SEt0uHuKpCq_BcvnVR5WXvmC8nfyISLDNf3P_uf3Qp0/edit?usp=sharing",
      category: "Research",
      color: "#0F9D58" // Success Green
    },
    {
      title: "System Diagrams",
      description: "Visual maps of the System Architecture, Process Flow Diagram, Context Diagram, DFD Level 1, and Use Case logic.",
      url: "https://lucid.app/lucidchart/21b50bf7-dd55-4e51-a3c9-6ba9c36ae385/edit?viewport_loc=-1564%2C3167%2C2574%2C2205%2CZ3hTaOZ9RGp5&invitationId=inv_c5e1c3b6-e785-417c-a0a1-e3ed30ece604",
      category: "Design",
      color: "#F4B400" // Warning Yellow
    },
    {
  title: "UI Design Prototype",
  description: "Interactive prototype demonstrating the BATSU-WISE user interface and core navigation flow.",
  url: "https://www.figma.com/design/al1RH68xQCPs952UBFzUvK/Capstone-Prototype?node-id=0-1&p=f&t=uDjfhCUj7oWvACX5-0",
  category: "Design",
  color: "#c72321" 
},
    {
      title: "PowerPoint",
      description: "Presentation slides for the Pre-Oral Defense.",
      url: "https://canva.link/udwtxl1rh3cw19k",
      category: "Presentation",
      color: "#FF5722"
    },
  ];

  return (
    <div className={`p-6 lg:p-10 min-h-screen transition-colors duration-300 ${dark ? "bg-gray-900" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className={`text-3xl font-bold ${dark ? "text-white" : "text-gray-900"}`}>
            Important Links
          </h1>
          <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
            A centralized directory for the BATSU-WISE project artifacts and research documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group p-6 rounded-2xl shadow-sm border transition-all duration-300 ${
                dark 
                ? "bg-gray-800 border-gray-700 hover:border-[#c72321] shadow-none" 
                : "bg-white border-gray-100 hover:shadow-md hover:border-[#c72321]"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div 
                   className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                   style={{ backgroundColor: link.color }}
                >
                  {link.title.charAt(0)}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                  dark ? "bg-gray-700 text-gray-400" : "bg-gray-50 text-gray-400"
                }`}>
                  {link.category}
                </span>
              </div>
              
              <h3 className={`text-lg font-bold mb-2 group-hover:text-[#c72321] transition-colors ${
                dark ? "text-white" : "text-gray-900"
              }`}>
                {link.title}
              </h3>
              <p className={`text-xs leading-relaxed ${dark ? "text-gray-500" : "text-gray-400"}`}>
                {link.description}
              </p>
              
              <div className="mt-6 flex items-center text-xs font-bold text-[#c72321] opacity-0 group-hover:opacity-100 transition-opacity">
                ACCESS LINK
                <svg className="w-3 h-3 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;