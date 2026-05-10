// src/data/manuscript.jsx
export const MANUSCRIPT_DATA = {
  "Background of the Study": {
    isParent: true,
    summary: "An overview of the transition from manual water management to a data-driven digital framework at BatStateU TNEU-Balayan.",
    subSections: [
      {
        title: "The Core Problem",
        content: (
          <div className="space-y-3">
            <p>Water is a critical daily resource, yet the current distribution system at <strong>BatStateU TNEU Balayan Campus</strong> relies on a predominantly <u>manual process</u> for recording and reporting data.</p>
            <p>Key issues identified in the current manual workflow include:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Fragmented Reporting:</strong> Submeter data is currently shared via messaging apps and the other records are stored in different storages, leading to  <b>disorganized records and "lost" data</b>.</li>
              <li><strong>Prone to Error:</strong> The multi-step process of manual photography, encoding, and transcription increases the risk of human error in computation and reporting.</li>
              <li><strong>Operational Gaps:</strong> Separate management of water quality tests and maintenance activities prevents a unified view of the campus water status.</li>
            </ul>
          </div>
        )
      },
      {
    title: "The Impact",
    content: (
        <div className="space-y-6">
            <p>
                The persistence of manual inefficiencies results in poor data management, which ultimately hinders the university's ability to make informed, proactive decisions regarding resource sustainability. This creates a significant operational gap characterized by:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Lack of Foresight:</strong> Without automated analysis, the university cannot identify unusual consumption spikes or leaks until after they occur. This technological gap prevents proactive monitoring and leads to <u>unnecessary water wastage and infrastructure neglect</u> because potential issues are only discovered long after they have impacted university resources.</li>
              <li><strong>Delayed Decision-Making:</strong> Manual data handling slows down report generation, hindering the administration’s ability to plan <u>budgets or sustainability strategies effectively</u>. This creates a reactive environment where critical issues remain undetected until they escalate into major operational problems, leaving the institution with no historical baseline to justify strategic utility investments.</li></ul>      
        </div>
    )
},
      {
        title: "The Proposed Solution",
content: (
  <>
    <p>To bridge the gap between data collection and analysis, <strong>BATSU-WISE</strong> replaces outdated manual procedures with a data-driven framework through three core pillars:</p>
    <ul className="list-disc pl-5 space-y-1">
      <li>
        <strong>Digital Centralization:</strong> Transitions the campus from fragmented manual logbooks and messaging apps to a unified web-based repository. This ensures that all water consumption, maintenance logs, and quality records are securely stored, easily accessible, and protected from the data loss common in physical filing systems.
      </li>
      <li>
        <strong>Intelligent Analysis:</strong> Employs <strong>OCR</strong> and <strong>AI</strong> to bridge the divide between field-based data collection and high-level planning. By automatically extracting data from photos and analyzing historical patterns, the system removes human error from the equation and provides a sophisticated understanding of campus-wide utility behavior.
      </li>
      <li>
        <strong>Strategic Oversight:</strong> Provides a <strong>Decision Support System (DSS)</strong> that transforms raw numerical data into predictive forecasts and actionable institutional recommendations. This empowers administrators to move beyond basic record-keeping toward proactive resource management, optimized budgeting, and long-term sustainability planning.
      </li>
    </ul>
  </>
)
      }
    ]
  },

  "Objectives of the Study": {
    isParent: true,
    summary: "The roadmap for developing an integrated system to monitor, analyze, and optimize university water usage.",
    subSections: [
      {
        title: "General Objective",
        content: (
          <p className="font-semibold text-[#c72321]">
            To design and develop an Integrated Water Distribution Monitoring and Decision Support System that will monitor, analyze, and optimize water usage to improve efficiency, accuracy, and reliability of water system operations.
          </p>
        )
      },
      {
        title: "Specific Objectives",
        content: (
          <ul className="list-decimal pl-5 space-y-3">
            <li><strong>Submeter Data Management and Photo-Logging Modules:</strong> Develop a module that  will provide structured <u>digital storage for submeter readings</u> with <u>Optical Character Recognition (OCR)</u> to automate data extraction from submeter photos.</li>
            <li><strong>Centralized Water Monitoring and Management System:</strong> Create a unified system for tracking maintenance (tank draining, pump monitoring) and laboratory results.</li>
            <li><strong>Business Analytics and AI-powered services:</strong> Integrate services for:
              <ul className="list-disc pl-5 mt-2 opacity-80">
                <li>Yearly/Monthly consumption comparisons.</li>
                <li>Submeter-by-submeter usage breakdown.</li>
                <li>Trend analysis dashboards showing historical consumption patterns.</li>
                <li>AI-driven demand forecasting.</li>
                <li>Anomaly detection to flag irregular or abnormal consumption.</li>
                <li>Actionable recommendations for maintenance scheduling or usage adjustments.</li>
              </ul>
            </li>
          </ul>
        )
      }
    ]
  },

  "Scope and Delimitations": {
    isParent: true,
    summary: "Boundaries of the project: What the system will and will not do.",
    subSections: [
      {
  title: "Project Scope",
  content: (
    <div className="space-y-2">
      <p>The system is a <strong>web-based platform</strong> providing:</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Comprehensive Data Management:</strong> A structured digital repository for submeter readings, water lab results, and maintenance logs.</li>
        <li><strong>AI-Powered Analytics:</strong> Features <strong>OCR</strong> for data extraction, demand forecasting, and anomaly detection to identify leaks.</li>
        <li><strong>Decision Support System (DSS):</strong> Interactive dashboards that deliver actionable, data-driven insights for strategic resource planning.</li>
        <li><strong>Multi-Platform Accessibility:</strong> Accessible via web and a <strong>PWA</strong> optimized for field personnel to log and verify data on-site.</li>
      </ul>
    </div>
  )
},
{
  title: "Delimitations",
  content: (
    <ul className="list-disc pl-5 space-y-1">
      <li><strong>No IoT Integration:</strong> Relies on manual photo uploads and digital entry rather than automated real-time sensors.</li>
      <li><strong>No Physical Control:</strong> Restricted to monitoring and analysis; the system <u>cannot</u> physically adjust valves or water distribution.</li>
      <li><strong>Restricted Access:</strong> Exclusively for authorized university personnel (Admin, FMO, GSO, Nurse); not for students or public use.</li>
      <li><strong>Data Dependency:</strong> System accuracy is strictly dependent on the correctness and consistency of user-encoded data and captures.</li>
    </ul>
  )
}
    ]
  },

  "Significance of the Study": {
    isParent: true,
    summary: "The impact of the system on various university stakeholders and global sustainability goals.",
    subSections: [
  {
    title: "Key Stakeholders",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3 border rounded-lg">
          <strong className="text-[#c72321]">Admin Services:</strong> Centralizes record-keeping and analytical reporting for strategic budgeting, while automating submeter digitization to assist the Admin Aide.
        </div>
        <div className="p-3 border rounded-lg">
          <strong className="text-[#c72321]">FMO:</strong> Provides a digital log for maintenance and pump status tracking, enabling faster response times and reliable infrastructure safety.
        </div>
        <div className="p-3 border rounded-lg">
          <strong className="text-[#c72321]">GSO:</strong> Standardizes the digital workflow for meter readings, replacing scattered messaging reports with clearly labeled and organized data.
        </div>
        <div className="p-3 border rounded-lg">
          <strong className="text-[#c72321]">Nurse:</strong> Facilitates campus-wide safety through a dedicated portal that instantly alerts the administration of water potability and laboratory results.
        </div>
        <div className="p-3 border rounded-lg">
          <strong className="text-[#c72321]">Future Researchers:</strong> Offers a documented framework for digitizing manual processes and serves as a technical foundation for future IoT integrations.
        </div>
      </div>
    )
  },
  {
    title: "Institutional & Global Impact",
    content: (
      <div className="space-y-3">
        <p>
          <strong>Batangas State University:</strong> Modernizes utility infrastructure to support the Campus Sustainability Plan, fostering transparency and data-backed innovation campus-wide.
        </p>
        <p>
          <strong>UN SDG 6 (Clean Water and Sanitation):</strong> Supports global goals by enhancing monitoring and analysis to promote water efficiency, reduce wastage, and strengthen sustainable resource management.
        </p>
      </div>
    )
  }
]
  },

  "Definition of Terms": {
    isParent: true,
    summary: "Technical and operational definitions used within the project.",
    subSections: [
  {
    title: "Technical Concepts",
    content: (
      <dl className="space-y-4">
        <div>
          <dt className="font-bold text-[#c72321]">Anomaly</dt>
          <dd className="pl-4 opacity-80 italic">A situation or data point that is unusual or not expected; in this study, it refers to irregular consumption patterns signaling leaks or malfunctions.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Artificial Intelligence (AI)</dt>
          <dd className="pl-4 opacity-80 italic">Technology enabling machines to simulate human intelligence for learning, problem-solving, and generating automated recommendations.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Business Analytics</dt>
          <dd className="pl-4 opacity-80 italic">The process of collecting and analyzing data to transform raw information into insights for measuring performance and predicting outcomes.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Decision Support System (DSS)</dt>
          <dd className="pl-4 opacity-80 italic">A real-time tool combining data and models to support the evaluation and analysis of information for complex decision-making situations.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Demand Forecasting</dt>
          <dd className="pl-4 opacity-80 italic">The predictive process of using historical data to estimate future demand and support proactive business decisions.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Optical Character Recognition (OCR)</dt>
          <dd className="pl-4 opacity-80 italic">Technology utilizing automated data extraction to convert images of text into machine-readable and editable digital formats.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Photo-Logging</dt>
          <dd className="pl-4 opacity-80 italic">A system feature allowing authorized personnel to upload digital images of submeter readings to ensure data accuracy and auditability.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Submeter</dt>
          <dd className="pl-4 opacity-80 italic">A device used to measure consumption within individual units of a larger property to provide precise data for usage monitoring.</dd>
        </div>
        <div>
          <dt className="font-bold text-[#c72321]">Trend Analysis</dt>
          <dd className="pl-4 opacity-80 italic">The evaluation of past data to identify patterns and changes, enabling informed predictions and improved long-term planning.</dd>
        </div>
      </dl>
    )
  }
]
  },

  "Related Systems": {
    isParent: true,
    summary: "Evaluation of existing water management solutions and the identification of research gaps[cite: 144].",
    subSections: [
      {
        title: "Comparative Analysis of Existing Systems",
        content: (
          <div className="space-y-6">
            <p>
              The proposed study builds upon a synthesis of existing water management research, identifying a persistent technological divide between high-precision hardware systems and administrative decision support[cite: 245, 246].
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Research Study</th>
                    <th className="border p-2">Key Features & Functionalities</th>
                    <th className="border p-2">Identified Gaps & Limitations</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2 font-semibold">Humnabadkar et al. (2024)</td>
                    <td className="border p-2 text-sm">Real-time pH, turbidity, and flow monitoring via ESP32 with threshold-based alerts[cite: 145, 146].</td>
                    <td className="border p-2 text-sm italic">Lacks sophisticated Decision Support (DSS), long-term demand forecasting, or predictive analytics[cite: 148, 149].</td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">Rajanbabu et al. (2025)</td>
                    <td className="border p-2 text-sm">WARM-IoT system using fuzzy logic to optimize electricity and regulate motor operations[cite: 154, 156].</td>
                    <td className="border p-2 text-sm italic">Heavy reliance on automated hardware sensors that are not feasible in manual-recording environments[cite: 159].</td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">Mencias et al. (2024)</td>
                    <td className="border p-2 text-sm">eBillH20 system for automated billing calculation and SMS notifications[cite: 188, 189].</td>
                    <td className="border p-2 text-sm italic">Strictly transactional; lacks demand forecasting, anomaly detection, or intelligent decision support[cite: 191, 195].</td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">Lall et al. (2024)</td>
                    <td className="border p-2 text-sm">Retrofit framework using deep learning (ResNet-18) for automated analog meter reading[cite: 227, 228].</td>
                    <td className="border p-2 text-sm italic">Absence of a DSS capable of supporting predictive analytics and institution-wide recommendations[cite: 230, 231].</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              <strong>Synthesis of Gaps:</strong> While current research excels in specific monitoring or billing roles, a recurring gap is the absence of a comprehensive <strong>Decision Support System (DSS)</strong> capable of transforming raw data into proactive administrative actions[cite: 246, 247, 248].
            </p>
          </div>
        )
      }
    ]
  },
  "Related Technologies": {
    isParent: true,
    summary: "Technical frameworks, tools, and platforms utilized to develop the integrated system[cite: 819, 820].",
    subSections: [
      {
        title: "System Development Stack",
        content: (
          <div className="space-y-4">
            <p>The development of <strong>BATSU-WISE</strong> utilizes a modern full-stack architecture selected for institutional scalability and performance[cite: 819, 820].</p>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Frontend (React.js & Tailwind CSS):</strong> React provides a lightweight, mobile-first experience essential for GSO field personnel[cite: 826]. Tailwind CSS supports high-contrast, custom dashboard aesthetics tailored for administrative oversight[cite: 831, 833].
              </li>
              <li>
                <strong>Backend (Node.js & Express.js):</strong> Node.js handles high-speed concurrent processing for institutional demand[cite: 845]. Express.js offers a flexible, custom architecture without the constraints of opinionated frameworks[cite: 835, 836].
              </li>
              <li>
                <strong>Database (Supabase / PostgreSQL):</strong> PostgreSQL is utilized for its superior handling of low data latency and complex relational queries required for predictive analytics[cite: 849, 855].
              </li>
              <li>
                <strong>Intelligence (Google Gemini & OCR.space):</strong> The <strong>OCR.space API</strong> automates data ingestion from submeter photos[cite: 797, 860]. <strong>Google Gemini AI</strong> integrates diverse datasets for demand forecasting, anomaly detection, and actionable recommendations[cite: 802, 863, 814].
              </li>
            </ul>
          </div>
        )
      }
    ]
  },
  "Conceptual Framework": {
    isParent: true,
    summary: "The Input-Process-Output (IPO) model illustrating the transformation of data into strategic insights[cite: 354, 355].",
    subSections: [
      {
        title: "IPO Model Blueprint",
        content: (
          <div className="space-y-4">
            <p>
              The framework follows an <strong>Input-Process-Output (IPO)</strong> model designed to resolve operational inefficiencies by centralizing water-related data into a unified digital environment[cite: 354, 355].
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-3 border rounded bg-blue-50">
                <h4 className="font-bold border-b mb-2">INPUT</h4>
                <p className="text-xs italic">User Credentials, Submeter Photos, Water Quality Records, and Contextual Academic Events[cite: 377, 378, 379].</p>
              </div>
              <div className="p-3 border rounded bg-green-50">
                <h4 className="font-bold border-b mb-2">PROCESS</h4>
                <p className="text-xs italic">OCR Extraction & Verification, Automated Consumption Computation, and AI-Powered Analytical Services[cite: 380, 381, 384].</p>
              </div>
              <div className="p-3 border rounded bg-yellow-50">
                <h4 className="font-bold border-b mb-2">OUTPUT</h4>
                <p className="text-xs italic">Interactive Dashboards, Demand Forecasts, Anomaly Alerts, and Proactive Decision Support[cite: 385, 386, 387].</p>
              </div>
            </div>
            <p className="text-sm">
              This transition from raw input to analytical output aims to reduce resource wastage and promote sustainable management practices campus-wide[cite: 388, 51].
            </p>
          </div>
        )
      }
    ]
  },
  

  };