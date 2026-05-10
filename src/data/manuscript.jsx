// src/data/manuscript.jsx
export const MANUSCRIPT_DATA = {
  "Background of the Study": {
    isParent: true,
    summary:
      "An overview of the transition from manual water management to a data-driven digital framework at BatStateU TNEU-Balayan.",
    subSections: [
      {
        title: "The Core Problem",
        content: (
          <div className="space-y-3">
            <p>
              Water is a critical daily resource, yet the current distribution
              system at <strong>BatStateU TNEU Balayan Campus</strong> relies on
              a predominantly <u>manual process</u> for recording and reporting
              data.
            </p>
            <p>Key issues identified in the current manual workflow include:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Fragmented Reporting:</strong> Submeter data is
                currently shared via messaging apps and the other records are
                stored in different storages, leading to{" "}
                <b>disorganized records and "lost" data</b>.
              </li>
              <li>
                <strong>Prone to Error:</strong> The multi-step process of
                manual photography, encoding, and transcription increases the
                risk of human error in computation and reporting.
              </li>
              <li>
                <strong>Operational Gaps:</strong> Separate management of water
                quality tests and maintenance activities prevents a unified view
                of the campus water status.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "The Impact",
        content: (
          <div className="space-y-6">
            <p>
              The persistence of manual inefficiencies results in poor data
              management, which ultimately hinders the university's ability to
              make informed, proactive decisions regarding resource
              sustainability. This creates a significant operational gap
              characterized by:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Lack of Foresight:</strong> Without automated analysis,
                the university cannot identify unusual consumption spikes or
                leaks until after they occur. This technological gap prevents
                proactive monitoring and leads to{" "}
                <u>unnecessary water wastage and infrastructure neglect</u>{" "}
                because potential issues are only discovered long after they
                have impacted university resources.
              </li>
              <li>
                <strong>Delayed Decision-Making:</strong> Manual data handling
                slows down report generation, hindering the administration’s
                ability to plan{" "}
                <u>budgets or sustainability strategies effectively</u>. This
                creates a reactive environment where critical issues remain
                undetected until they escalate into major operational problems,
                leaving the institution with no historical baseline to justify
                strategic utility investments.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "The Proposed Solution",
        content: (
          <>
            <p>
              To bridge the gap between data collection and analysis,{" "}
              <strong>BATSU-WISE</strong> replaces outdated manual procedures
              with a data-driven framework through three core pillars:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Digital Centralization:</strong> Transitions the campus
                from fragmented manual logbooks and messaging apps to a unified
                web-based repository. This ensures that all water consumption,
                maintenance logs, and quality records are securely stored,
                easily accessible, and protected from the data loss common in
                physical filing systems.
              </li>
              <li>
                <strong>Intelligent Analysis:</strong> Employs{" "}
                <strong>OCR</strong> and <strong>AI</strong> to bridge the
                divide between field-based data collection and high-level
                planning. By automatically extracting data from photos and
                analyzing historical patterns, the system removes human error
                from the equation and provides a sophisticated understanding of
                campus-wide utility behavior.
              </li>
              <li>
                <strong>Strategic Oversight:</strong> Provides a{" "}
                <strong>Decision Support System (DSS)</strong> that transforms
                raw numerical data into predictive forecasts and actionable
                institutional recommendations. This empowers administrators to
                move beyond basic record-keeping toward proactive resource
                management, optimized budgeting, and long-term sustainability
                planning.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },

  "Objectives of the Study": {
    isParent: true,
    summary:
      "The roadmap for developing an integrated system to monitor, analyze, and optimize university water usage.",
    subSections: [
      {
        title: "General Objective",
        content: (
          <p className="font-semibold text-[#c72321]">
            To design and develop an Integrated Water Distribution Monitoring
            and Decision Support System that will monitor, analyze, and optimize
            water usage to improve efficiency, accuracy, and reliability of
            water system operations.
          </p>
        ),
      },
      {
        title: "Specific Objectives",
        content: (
          <ul className="list-decimal pl-5 space-y-3">
            <li>
              <strong>
                Submeter Data Management and Photo-Logging Modules:
              </strong>{" "}
              Develop a module that will provide structured{" "}
              <u>digital storage for submeter readings</u> with{" "}
              <u>Optical Character Recognition (OCR)</u> to automate data
              extraction from submeter photos.
            </li>
            <li>
              <strong>
                Centralized Water Monitoring and Management System:
              </strong>{" "}
              Create a unified system for tracking maintenance (tank draining,
              pump monitoring) and laboratory results.
            </li>
            <li>
              <strong>Business Analytics and AI-powered services:</strong>{" "}
              Integrate services for:
              <ul className="list-disc pl-5 mt-2 opacity-80">
                <li>Yearly/Monthly consumption comparisons.</li>
                <li>Submeter-by-submeter usage breakdown.</li>
                <li>
                  Trend analysis dashboards showing historical consumption
                  patterns.
                </li>
                <li>AI-driven demand forecasting.</li>
                <li>
                  Anomaly detection to flag irregular or abnormal consumption.
                </li>
                <li>
                  Actionable recommendations for maintenance scheduling or usage
                  adjustments.
                </li>
              </ul>
            </li>
          </ul>
        ),
      },
    ],
  },

  "Scope and Delimitations": {
    isParent: true,
    summary: "Boundaries of the project: What the system will and will not do.",
    subSections: [
      {
        title: "Project Scope",
        content: (
          <div className="space-y-2">
            <p>
              The system is a <strong>web-based platform</strong> providing:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Comprehensive Data Management:</strong> A structured
                digital repository for submeter readings, water lab results, and
                maintenance logs.
              </li>
              <li>
                <strong>AI-Powered Analytics:</strong> Features{" "}
                <strong>OCR</strong> for data extraction, demand forecasting,
                and anomaly detection to identify leaks.
              </li>
              <li>
                <strong>Decision Support System (DSS):</strong> Interactive
                dashboards that deliver actionable, data-driven insights for
                strategic resource planning.
              </li>
              <li>
                <strong>Multi-Platform Accessibility:</strong> Accessible via
                web and a <strong>PWA</strong> optimized for field personnel to
                log and verify data on-site.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Delimitations",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>No IoT Integration:</strong> Relies on manual photo
              uploads and digital entry rather than automated real-time sensors.
            </li>
            <li>
              <strong>No Physical Control:</strong> Restricted to monitoring and
              analysis; the system <u>cannot</u> physically adjust valves or
              water distribution.
            </li>
            <li>
              <strong>Restricted Access:</strong> Exclusively for authorized
              university personnel (Admin, FMO, GSO, Nurse); not for students or
              public use.
            </li>
            <li>
              <strong>Data Dependency:</strong> System accuracy is strictly
              dependent on the correctness and consistency of user-encoded data
              and captures.
            </li>
          </ul>
        ),
      },
    ],
  },

  "Significance of the Study": {
    isParent: true,
    summary:
      "The impact of the system on various university stakeholders and global sustainability goals.",
    subSections: [
      {
        title: "Key Stakeholders",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 border rounded-lg">
              <strong className="text-[#c72321]">Admin Services:</strong>{" "}
              Centralizes record-keeping and analytical reporting for strategic
              budgeting, while automating submeter digitization to assist the
              Admin Aide.
            </div>
            <div className="p-3 border rounded-lg">
              <strong className="text-[#c72321]">FMO:</strong> Provides a
              digital log for maintenance and pump status tracking, enabling
              faster response times and reliable infrastructure safety.
            </div>
            <div className="p-3 border rounded-lg">
              <strong className="text-[#c72321]">GSO:</strong> Standardizes the
              digital workflow for meter readings, replacing scattered messaging
              reports with clearly labeled and organized data.
            </div>
            <div className="p-3 border rounded-lg">
              <strong className="text-[#c72321]">Nurse:</strong> Facilitates
              campus-wide safety through a dedicated portal that instantly
              alerts the administration of water potability and laboratory
              results.
            </div>
            <div className="p-3 border rounded-lg">
              <strong className="text-[#c72321]">Future Researchers:</strong>{" "}
              Offers a documented framework for digitizing manual processes and
              serves as a technical foundation for future IoT integrations.
            </div>
          </div>
        ),
      },
      {
        title: "Institutional & Global Impact",
        content: (
          <div className="space-y-3">
            <p>
              <strong>Batangas State University:</strong> Modernizes utility
              infrastructure to support the Campus Sustainability Plan,
              fostering transparency and data-backed innovation campus-wide.
            </p>
            <p>
              <strong>UN SDG 6 (Clean Water and Sanitation):</strong> Supports
              global goals by enhancing monitoring and analysis to promote water
              efficiency, reduce wastage, and strengthen sustainable resource
              management.
            </p>
          </div>
        ),
      },
    ],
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
              <dd className="pl-4 opacity-80 italic">
                A situation or data point that is unusual or not expected; in
                this study, it refers to irregular consumption patterns
                signaling leaks or malfunctions.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">
                Artificial Intelligence (AI)
              </dt>
              <dd className="pl-4 opacity-80 italic">
                Technology enabling machines to simulate human intelligence for
                learning, problem-solving, and generating automated
                recommendations.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">Business Analytics</dt>
              <dd className="pl-4 opacity-80 italic">
                The process of collecting and analyzing data to transform raw
                information into insights for measuring performance and
                predicting outcomes.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">
                Decision Support System (DSS)
              </dt>
              <dd className="pl-4 opacity-80 italic">
                A real-time tool combining data and models to support the
                evaluation and analysis of information for complex
                decision-making situations.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">Demand Forecasting</dt>
              <dd className="pl-4 opacity-80 italic">
                The predictive process of using historical data to estimate
                future demand and support proactive business decisions.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">
                Optical Character Recognition (OCR)
              </dt>
              <dd className="pl-4 opacity-80 italic">
                Technology utilizing automated data extraction to convert images
                of text into machine-readable and editable digital formats.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">Photo-Logging</dt>
              <dd className="pl-4 opacity-80 italic">
                A system feature allowing authorized personnel to upload digital
                images of submeter readings to ensure data accuracy and
                auditability.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">Submeter</dt>
              <dd className="pl-4 opacity-80 italic">
                A device used to measure consumption within individual units of
                a larger property to provide precise data for usage monitoring.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#c72321]">Trend Analysis</dt>
              <dd className="pl-4 opacity-80 italic">
                The evaluation of past data to identify patterns and changes,
                enabling informed predictions and improved long-term planning.
              </dd>
            </div>
          </dl>
        ),
      },
    ],
  },

  "Related Systems": {
    isParent: true,
    summary:
      "Evaluation of existing water management solutions and the identification of research gaps[cite: 144].",
    subSections: [
      {
        title: "Comparative Analysis of Existing Systems",
        content: (
          <div className="space-y-6">
            <p>
              The proposed study builds upon a synthesis of existing water
              management research, identifying a persistent technological divide
              between high-precision hardware systems and administrative
              decision support[cite: 245, 246].
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Research Study</th>
                    <th className="border p-2">
                      Key Features & Functionalities
                    </th>
                    <th className="border p-2">
                      Identified Gaps & Limitations
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2 font-semibold">
                      Humnabadkar et al. (2024)
                    </td>
                    <td className="border p-2 text-sm">
                      Real-time pH, turbidity, and flow monitoring via ESP32
                      with threshold-based alerts[cite: 145, 146].
                    </td>
                    <td className="border p-2 text-sm italic">
                      Lacks sophisticated Decision Support (DSS), long-term
                      demand forecasting, or predictive analytics[cite: 148,
                      149].
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">
                      Rajanbabu et al. (2025)
                    </td>
                    <td className="border p-2 text-sm">
                      WARM-IoT system using fuzzy logic to optimize electricity
                      and regulate motor operations[cite: 154, 156].
                    </td>
                    <td className="border p-2 text-sm italic">
                      Heavy reliance on automated hardware sensors that are not
                      feasible in manual-recording environments[cite: 159].
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">
                      Mencias et al. (2024)
                    </td>
                    <td className="border p-2 text-sm">
                      eBillH20 system for automated billing calculation and SMS
                      notifications[cite: 188, 189].
                    </td>
                    <td className="border p-2 text-sm italic">
                      Strictly transactional; lacks demand forecasting, anomaly
                      detection, or intelligent decision support[cite: 191,
                      195].
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold">
                      Lall et al. (2024)
                    </td>
                    <td className="border p-2 text-sm">
                      Retrofit framework using deep learning (ResNet-18) for
                      automated analog meter reading[cite: 227, 228].
                    </td>
                    <td className="border p-2 text-sm italic">
                      Absence of a DSS capable of supporting predictive
                      analytics and institution-wide recommendations[cite: 230,
                      231].
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              <strong>Synthesis of Gaps:</strong> While current research excels
              in specific monitoring or billing roles, a recurring gap is the
              absence of a comprehensive{" "}
              <strong>Decision Support System (DSS)</strong> capable of
              transforming raw data into proactive administrative actions[cite:
              246, 247, 248].
            </p>
          </div>
        ),
      },
    ],
  },
  "Related Technologies": {
    isParent: true,
    summary:
      "Technical frameworks, tools, and platforms utilized to develop the integrated system[cite: 819, 820].",
    subSections: [
      {
        title: "System Development Stack",
        content: (
          <div className="space-y-4">
            <p>
              The development of <strong>BATSU-WISE</strong> utilizes a modern
              full-stack architecture selected for institutional scalability and
              performance[cite: 819, 820].
            </p>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Frontend (React.js & Tailwind CSS):</strong> React
                provides a lightweight, mobile-first experience essential for
                GSO field personnel[cite: 826]. Tailwind CSS supports
                high-contrast, custom dashboard aesthetics tailored for
                administrative oversight[cite: 831, 833].
              </li>
              <li>
                <strong>Backend (Node.js & Express.js):</strong> Node.js handles
                high-speed concurrent processing for institutional demand[cite:
                845]. Express.js offers a flexible, custom architecture without
                the constraints of opinionated frameworks[cite: 835, 836].
              </li>
              <li>
                <strong>Database (Supabase / PostgreSQL):</strong> PostgreSQL is
                utilized for its superior handling of low data latency and
                complex relational queries required for predictive
                analytics[cite: 849, 855].
              </li>
              <li>
                <strong>Intelligence (Google Gemini & OCR.space):</strong> The{" "}
                <strong>OCR.space API</strong> automates data ingestion from
                submeter photos[cite: 797, 860].{" "}
                <strong>Google Gemini AI</strong> integrates diverse datasets
                for demand forecasting, anomaly detection, and actionable
                recommendations[cite: 802, 863, 814].
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
  "Conceptual Framework": {
    isParent: true,
    summary:
      "The Input-Process-Output (IPO) model illustrating the transformation of data into strategic insights.",
    subSections: [
      {
        title: "IPO Model Blueprint",
        content: (
          <div className="space-y-4">
            <p>
              The framework follows an{" "}
              <strong>Input-Process-Output (IPO)</strong> model designed to
              resolve operational inefficiencies by centralizing water-related
              data into a unified digital environment[cite: 354, 355].
            </p>
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/conceptual-framework.png"
                alt="Conceptual Framework (IPO Model) of the BATSU-WISE System"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">
                Figure 1: Conceptual Framework of the Study
              </p>
            </div>
            <div className="space-y-6 text-sm leading-relaxed">
  <p>
    The framework establishes a logical progression that begins with the <strong>Input phase</strong>, which serves as the critical foundation by centralizing raw data from campus infrastructure. This phase integrates secure User Credentials, monthly submeter readings with photo-logs, quarterly potability results, and maintenance records, all contextualized by academic calendars to ensure operations align with the university's actual cycles.
  </p>

  <p>
    This foundational data flows into the <strong>Process phase</strong>, the engine of transformation. Here, raw inputs are converted into structured information through <strong>OCR Extraction & Verification</strong>, which automates numerical extraction from submeter images while allowing for human verification. This stage standardizes records to eliminate the fragmentation of previous manual systems, enabling automated facility-level computations enhanced by AI-powered forecasting and anomaly detection.
  </p>

  <p>
    The <strong>Output phase</strong> serves as the final step, translating processed data into actionable results. Through interactive dashboards and automated alerts, the system delivers precise demand forecasts for long-term planning and immediate notifications for unusual consumption spikes.
  </p>

  <div className="p-4">
    <p className="italic font-medium">
      Ultimately, this seamless transition from raw input to analytical output completes the IPO cycle, providing a proactive decision support mechanism that reduces resource wastage and promotes sustainable management practices campus-wide.
    </p>
  </div>
</div>
            <p className="text-sm">
              This transition from raw input to analytical output aims to reduce
              resource wastage and promote sustainable management practices
              campus-wide.
            </p>
          </div>
        ),
      },
    ],
  },

  "Research Design": {
    isParent: true,
    summary:
      "The iterative framework and structured methodology that will be used to develop the BATSU-WISE system.",
    subSections: [
      {
        title: "Agile Development Methodology",
        content: (
          <div className="space-y-4">
            <p>
              This study will utilize the{" "}
              <strong>Agile Development Methodology</strong> in the design and
              development of the proposed web-based water distribution
              monitoring and decision support system for Batangas State
              University. Agile is an iterative and flexible approach
              that emphasizes continuous development, collaboration, and user
              feedback.
            </p>
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/agile.png"
                alt="Agile Development Model"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">
                Figure 2: Agile Development Model
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">
                  Requirements Gathering Phase:
                </strong>
                <p className="text-sm mt-1">
                  The researchers will conduct interviews and observations with
                  the assigned personnel of the FMO and Administration Services
                  to understand the current manual processes.
                  Collected data will be analyzed to identify system
                  requirements and organized into prioritized features.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">Design Phase:</strong>
                <p className="text-sm mt-1">
                  Researchers will develop the system architecture, database
                  structure, and user interface[cite: 412]. Wireframes and
                  mock-ups will be created to illustrate user interactions,
                  focusing on simplicity, clarity, and usability.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">Development Phase:</strong>
                <p className="text-sm mt-1">
                  The system will be built based on defined requirements, with
                  features divided into smaller tasks and developed
                  incrementally. A critical component will be
                  the integration of <strong>OCR</strong> to automate data
                  extraction from submeter photo-logs.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">Testing Phase:</strong>
                <p className="text-sm mt-1">
                  The system will be evaluated to ensure features function
                  correctly and meet requirements. This study will
                  emphasize active client involvement through bi-weekly
                  consultations and Sprint Reviews with functional
                  prototypes.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">Deployment Phase:</strong>
                <p className="text-sm mt-1">
                  The finalized system will be made accessible through web
                  browsers for authorized users. Users will be
                  oriented on proper system use, ensuring a smooth transition
                  from manual recording to a centralized digital platform.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-gray-50">
                <strong className="text-[#c72321]">Review Phase:</strong>
                <p className="text-sm mt-1">
                  The live platform will be assessed for its effectiveness in
                  improving institutional data organization. User
                  feedback will be gathered to evaluate performance and identify
                  areas for further improvement or refinement.
                </p>
              </div>
            </div>
            <p className="text-sm italic border-t pt-2">
              This iterative flow will ensure that the development process
              concludes with a functional, high-performance system that supports
              the long-term sustainability plan of the university.
            </p>
          </div>
        ),
      },
    ],
  },
  "Client Requirements Analysis": {
    isParent: true,
    summary:
      "An evaluation of the current system architecture, stakeholder profiles, and operational challenges that define the project requirements[cite: 440, 441].",
    subSections: [
      {
        title: "Client Profile",
        content: (
          <div className="space-y-4">
            <p>
              Batangas State University – The National Engineering University
              (BatStateU) Balayan Campus operates as a satellite campus hosting
              diverse facilities, including academic buildings, laboratories,
              and administrative offices, all linked to a shared water
              distribution system.
            </p>
            <p>
              The institution currently manages its utilities through manual
              data collection and fragmented communication, relying on
              hand-recorded logs and informal messaging platforms. The{" "}
              <strong>BATSU-WISE</strong> system will primarily serve four key
              entities:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321]">
                  Facilities Management Office (FMO):
                </strong>
                <p className="text-sm mt-1">
                  Responsible for infrastructure maintenance, pump monitoring,
                  and tank cleaning operations.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321]">
                  General Services Office (GSO):
                </strong>
                <p className="text-sm mt-1">
                  In charge of collecting submeter readings across various
                  campus locations.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321]">
                  Administration Services:
                </strong>
                <p className="text-sm mt-1">
                  Oversees high-level reporting and administrative
                  decision-making for campus utilities.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321]">University Nurse:</strong>
                <p className="text-sm mt-1">
                  Facilitates quarterly water potability testing and manages
                  safety compliance records.
                </p>
              </div>
            </div>
            <p className="text-sm italic border-t pt-2">
              The analysis of these stakeholder roles and their current manual
              workflows forms the technical basis for the proposed digital
              transformation.
            </p>
          </div>
        ),
      },
      {
        title: "Current System Analysis",
        content: (
          <div className="space-y-6">
            <p>
              The current water distribution management at Batangas State
              University – Balayan Campus relies on a decentralized and manual
              workflow. Data is primarily collected through physical observation
              and transmitted via informal communication channels, leading to
              fragmented operations.
            </p>

            <div className="space-y-4">
              <div className="p-4 border-l-4 border-[#c72321] bg-gray-50">
                <h4 className="font-bold">1. Water Consumption Recording</h4>
                <p className="text-sm mt-1">
                  GSO personnel capture photos of physical meters and send them
                  to an Admin Aide via <strong>Messenger</strong>. The data is
                  manually computed and encoded into static Word documents or
                  Google Sheets, a process highly susceptible to human error and
                  disorganization.
                </p>
              </div>

              <div className="p-4 border-l-4 border-[#c72321] bg-gray-50">
                <h4 className="font-bold">2. Health and Safety Reporting</h4>
                <p className="text-sm mt-1">
                  The University Nurse receives physical laboratory results
                  regarding water potability and manually informs the Head of
                  Administration Services to ensure campus safety standards are
                  met.
                </p>
              </div>

              <div className="p-4 border-l-4 border-[#c72321] bg-gray-50">
                <h4 className="font-bold">
                  3. Maintenance and Repair Workflow
                </h4>
                <p className="text-sm mt-1">
                  Monthly pump inspections follow a rigid manual approval
                  process. If repairs exceed an estimated cost of{" "}
                  <strong>₱1,000</strong>, a formal ISO request must be filed
                  for approval before water distribution can be resumed.
                </p>
              </div>
            </div>

            <p className="text-sm italic bg-red-50 p-3 rounded border border-red-100">
              <strong>Conclusion:</strong> These manual computation methods and
              fragmented record-keeping practices highlight significant
              operational inefficiencies and a critical lack of a centralized
              digital platform.
            </p>
          </div>
        ),
      },
      {
        title: "Problem Identification",
        content: (
          <div className="space-y-6">
            <p>
              The current water management system at the university faces
              critical challenges stemming from technological, procedural, and
              human factors, leading to a{" "}
              <strong>largely reactive operational environment</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  Inefficient Data Entry
                </h4>
                <p className="text-sm">
                  Reliance on repetitive manual tasks and time-consuming
                  documentation makes the system highly susceptible to human
                  error and significant reporting inaccuracies.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  Lack of Standardization
                </h4>
                <p className="text-sm">
                  The informal use of messaging apps and the absence of
                  centralized storage result in disorganized digital records,
                  making information retrieval and institutional analysis
                  exceptionally difficult.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  Fragmented Monitoring
                </h4>
                <p className="text-sm">
                  Geographically dispersed submeters and the lack of a unified
                  database cause severe reporting delays, making it nearly
                  impossible to identify wastage or underground leakages.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  Absence of Analytics
                </h4>
                <p className="text-sm">
                  Without automated tools or anomaly detection, management
                  cannot forecast future demand or identify abnormal usage
                  patterns before they escalate into major problems.
                </p>
              </div>
            </div>

            <p className="text-sm italic border-t pt-4">
              These interconnected issues prevent a holistic view of the
              university's water infrastructure, hindering the organization's
              ability to implement proactive measures for sustainable resource
              management.
            </p>
          </div>
        ),
      },
      {
        title: "Functional Requirements",
        content: (
          <div className="space-y-6">
            <p>
              The system provides specialized operational capabilities tailored
              to the roles of five key university stakeholders, ensuring a
              streamlined and secure utility management workflow.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* GSO Personnel */}
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  1. GSO Personnel
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>Secure login validation for system access.</li>
                  <li>Upload high-resolution submeter photos via PWA.</li>
                  <li>
                    Automated data extraction using{" "}
                    <strong>OCR technology</strong>.
                  </li>
                  <li>
                    Real-time verification and editing of extracted readings.
                  </li>
                </ul>
              </div>

              {/* Admin Aide */}
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">2. Admin Aide</h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>Review verified digital readings and photo-logs.</li>
                  <li>Automated aggregation of total water consumption.</li>
                  <li>Maintain auditable digital trails of images and data.</li>
                  <li>
                    Input academic events via calendar interface for AI context.
                  </li>
                </ul>
              </div>

              {/* Facility Management Office */}
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  3. FMO Coordinator
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>
                    Manage digital logbooks for pump and tank maintenance.
                  </li>
                  <li>Schedule and monitor infrastructure repair history.</li>
                  <li>
                    Receive <strong>automated alerts</strong> for consumption
                    anomalies.
                  </li>
                  <li>Monitor leak detection and meter malfunctions.</li>
                </ul>
              </div>

              {/* Head of Administration Services */}
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] mb-2">
                  4. Head of Admin Services
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>Access interactive consumption trend dashboards.</li>
                  <li>
                    Review AI-powered <strong>demand forecasts</strong> and
                    insights.
                  </li>
                  <li>
                    Receive potability status notifications from lab results.
                  </li>
                  <li>Manage user accounts and role-based permissions.</li>
                </ul>
              </div>

              {/* University Nurse */}
              <div className="p-4 border rounded-lg bg-white shadow-sm md:col-span-2">
                <h4 className="font-bold text-[#c72321] mb-2">
                  5. University Nurse
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>
                    Encode and store quarterly water laboratory test results.
                  </li>
                  <li>
                    Manage official records pertaining to campus water
                    potability and health safety.
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-sm italic border-t pt-4">
              All users are restricted to specific modules based on their
              assigned roles to ensure data integrity and security across the
              platform.
            </p>

            <p>
              The Use Case Diagram of the <strong>BATSU-WISE System</strong>{" "}
              illustrates how the different stakeholders interact with the
              proposed system to manage campus water resources.
            </p>

            {/* Placeholder for Use Case Diagram */}
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/use-case-diagram.png"
                alt="Use Case Diagram of the BATSU-WISE System"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4">
                Figure 4: Use Case Diagram of the BATSU-WISE System
              </p>
            </div>

            <p>
              As demonstrated in Figure 4, the system assists in monitoring
              water consumption, maintenance, water quality, forecasting, and
              AI-based recommendations. The identified actors each
              possess specific responsibilities and access levels within the
              platform:
            </p>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321]">
                  Field Data Collection & Verification
                </h4>
                <p className="text-sm">
                  The <strong>GSO Personnel</strong> serve as the primary
                  interface for data collection, responsible for capturing and
                  uploading submeter images. Integrated{" "}
                  <strong>OCR technology</strong> automatically extracts
                  numerical readings, allowing for real-time verification and
                  correction before submission.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321]">
                  Operational Oversight
                </h4>
                <p className="text-sm">
                  The <strong>Admin Aide</strong> reviews digitized data and
                  manages school event records to help correlate usage spikes
                  with specific activities. Automated
                  calculations allow the Aide to instantly view total
                  consumption, streamlining institutional record-keeping.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321]">
                  Maintenance & Safety Integration
                </h4>
                <p className="text-sm">
                  The <strong>FMO Coordinator</strong> manages maintenance logs
                  and receives <strong>automated anomaly alerts</strong> for
                  technical interventions. Simultaneously, the{" "}
                  <strong>Nurse</strong> encodes laboratory results to ensure
                  water potability data is integrated for campus health
                  monitoring.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321]">
                  Administrative Decision Support
                </h4>
                <p className="text-sm">
                  The <strong>Head of Administration Services</strong> utilizes
                  condensed analytics, demand predictions, and{" "}
                  <strong>AI-based recommendations</strong> to make informed
                  decisions regarding resource optimization and institutional
                  safety. The system also provides instant
                  alerts on water potability status to ensure a safe campus
                  environment.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        title: "Non-Functional Requirements",
        content: (
          <div className="space-y-6">
            <p>
              The following requirements define the essential quality standards
              and operational constraints to ensure the{" "}
              <strong>BATSU-WISE</strong> platform remains performant, secure,
              reliable, and usable for all university stakeholders.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Performance */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#c72321] flex items-center gap-2">
                  <span>⚡</span> Performance
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-2 text-gray-700">
                  <li>
                    <strong>Rapid Processing:</strong> Consumption calculations
                    and dashboard updates will complete within 2.0 seconds of
                    submission.
                  </li>
                  <li>
                    <strong>OCR Speed:</strong> Numerical extraction from
                    submeter images will be finalized within 3.0 seconds to
                    maintain a seamless field workflow.
                  </li>
                  <li>
                    <strong>Concurrency:</strong> The interface will support
                    simultaneous access by all authorized stakeholders without
                    response time degradation.
                  </li>
                  <li>
                    <strong>Mobile Optimization:</strong> The photo submission
                    portal will be optimized for rapid loading on GSO mobile
                    devices.
                  </li>
                </ul>
              </div>

              {/* Security */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#c72321] flex items-center gap-2">
                  <span>🔒</span> Security
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-2 text-gray-700">
                  <li>
                    <strong>Data Silos:</strong> Strict enforcement of
                    role-based access ensures modules like potability records or
                    maintenance logs remain restricted to authorized users.
                  </li>
                  <li>
                    <strong>Encryption:</strong> All login credentials will be
                    encrypted during both transmission and storage.
                  </li>
                  <li>
                    <strong>Session Management:</strong> Authenticated sessions
                    will automatically expire after 15 minutes of inactivity.
                  </li>
                  <li>
                    <strong>Audit Trails:</strong> A read-only trail will be
                    maintained for all uploads and OCR results to prevent
                    unauthorized alterations.
                  </li>
                </ul>
              </div>

              {/* Reliability */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#c72321] flex items-center gap-2">
                  <span>🛡️</span> Reliability
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-2 text-gray-700">
                  <li>
                    <strong>Draft Recovery:</strong> The system will recover
                    unsubmitted drafts within 5 seconds of reconnection
                    following network interruptions.
                  </li>
                  <li>
                    <strong>Mathematical Integrity:</strong> Automated
                    consumption logic will maintain 100% accuracy to eliminate
                    manual computation errors.
                  </li>
                  <li>
                    <strong>OCR Accuracy:</strong> The extraction process will
                    maintain high recognition precision under standard lighting
                    to minimize manual corrections.
                  </li>
                  <li>
                    <strong>Consistent Alerting:</strong> The anomaly detection
                    system will reliably notify FMO coordinators of spikes
                    within predefined thresholds.
                  </li>
                </ul>
              </div>

              {/* Usability */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#c72321] flex items-center gap-2">
                  <span>🎨</span> Usability
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-2 text-gray-700">
                  <li>
                    <strong>Intuitive UI:</strong> A standardized interface
                    across all modules ensures first-time users can complete
                    primary tasks with a 95% success rate without formal
                    training.
                  </li>
                  <li>
                    <strong>Clean Design:</strong> High-contrast text and
                    logical data grouping allow administrative dashboards to be
                    interpreted within 5 seconds of viewing.
                  </li>
                  <li>
                    <strong>Real-time Feedback:</strong> Immediate visual or
                    haptic feedback (e.g., spinners or toast notifications) will
                    be provided for 100% of user actions.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ),
      },
      {
        title: "System Context",
        content: (
          <div className="space-y-6">
            <p>
              The <strong>BATSU-WISE System</strong> serves as the central hub
              for data exchange, coordinating information flow between
              university stakeholders to support water monitoring, maintenance,
              and administrative decision-making.
            </p>

            {/* Context Diagram Placeholder */}
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/context-diagram.png"
                alt="Context Diagram of the BATSU-WISE System"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4">
                Figure 5: Context Diagram of the BATSU-WISE System
              </p>
            </div>

            <div className="space-y-4">
              <p>
                The system facilitates a centralized flow of information,
                beginning with secure, role-based login credentials for all
                entities. Key data exchanges include:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg bg-white shadow-sm">
                  <h4 className="font-bold text-[#c72321] mb-1 text-sm">
                    GSO & Admin Aide
                  </h4>
                  <p className="text-xs text-gray-700">
                    GSO Personnel submit submeter readings and photos, while the
                    Admin Aide supplies academic event schedules and receives
                    digitized data for official documentation.
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-white shadow-sm">
                  <h4 className="font-bold text-[#c72321] mb-1 text-sm">
                    FMO Coordinator
                  </h4>
                  <p className="text-xs text-gray-700">
                    Manages maintenance records through the system and receives
                    critical outputs, such as maintenance history and anomaly
                    alerts, to guide technical interventions.
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-white shadow-sm">
                  <h4 className="font-bold text-[#c72321] mb-1 text-sm">
                    University Nurse
                  </h4>
                  <p className="text-xs text-gray-700">
                    Provides official laboratory test results, ensuring that
                    health safety data is integrated for continuous campus-wide
                    water quality monitoring.
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-white shadow-sm">
                  <h4 className="font-bold text-[#c72321] mb-1 text-sm">
                    Head of Administration
                  </h4>
                  <p className="text-xs text-gray-700">
                    Oversees the utility landscape via a dashboard providing
                    high-level consumption trends, demand forecasts, and
                    AI-generated recommendations.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-sm italic border-t pt-4">
              This integrated information architecture ensures that all
              stakeholders can make data-driven decisions to optimize water
              distribution and institutional resource management.
            </p>
          </div>
        ),
      },
    ],
  },

  "System Architecture": {
    isParent: true,
    summary:
      "A technical evaluation of the system's structural design, data pathways, and internal functional processes.",
    subSections: [
      {
        title: "System Architecture Diagram",
        content: (
          <div className="space-y-6">
            <p>
              The <strong>System Architecture Diagram</strong> of BATSU-WISE
              illustrates the communication between users, interfaces, and the
              central processing units of the smart water management system.
            </p>

            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/system-architecture.png"
                alt="System Architecture of the BATSU-WISE System"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4">
                Figure 6: System Architecture of the BATSU-WISE System
              </p>
            </div>

            <div className="space-y-4">
              <p>
                The architecture is designed to accommodate various stakeholders
                through a <strong>React.js web interface</strong> and a
                mobile-optimized <strong>Progressive Web App (PWA)</strong>.
              </p>
              <ul className="list-disc pl-5 text-sm space-y-2">
                <li>
                  <strong>Application Server:</strong> Acts as the central
                  processing unit, serving API services, analytics, and AI-based
                  decision support features.
                </li>
                <li>
                  <strong>AI Engine:</strong> Processes water consumption data
                  to generate demand forecasts, identify anomalies, and provide
                  management recommendations.
                </li>
                <li>
                  <strong>Database (Supabase/PostgreSQL):</strong> Securely
                  stores user accounts, submeter readings, maintenance logs, and
                  laboratory results.
                </li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        title: "Data Flow Diagram",
        content: (
          <div className="space-y-6">
            <p>
              The <strong>Level 1 Data Flow Diagram (DFD)</strong> provides a
              detailed decomposition of the system's internal processes and
              information pathways across seven distinct functional modules.
            </p>

            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <img
                src="src/images/data-flow-diagram.png"
                alt="Data Flow Diagram of the BATSU-WISE System"
                className="max-w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-4">
                Figure 7: Data Flow Diagram of the BATSU-WISE System
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  1.0 Login & Security
                </h4>
                <p className="text-xs">
                  Validates credentials for all external actors against the
                  Users DB to grant authenticated session access.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  2.0 Submeter Management
                </h4>
                <p className="text-xs">
                  Processes raw photos via OCR to extract values, writing
                  verified records to the Water Consumption DB.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  3.0 Academic Records
                </h4>
                <p className="text-xs">
                  Captures academic events to provide environmental context for
                  AI demand forecasting.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  4.0 Maintenance Monitoring
                </h4>
                <p className="text-xs">
                  Logs maintenance activities and provides historical tracking
                  for FMO and Administration.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  5.0 & 6.0 Analytics & AI
                </h4>
                <p className="text-xs">
                  Generates forecasts, anomaly alerts, and recommendations,
                  storing results in a centralized AI-Generated DB.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-sm">
                  7.0 Quality Management
                </h4>
                <p className="text-xs">
                  Records water potability test results from the Nurse to ensure
                  compliance and campus safety.
                </p>
              </div>
            </div>
          </div>
        ),
      },
    ],
  },
  "AI Integration Design": {
    isParent: true,
    summary:
      "A technical overview of the AI-driven modules designed to automate data ingestion, predict usage, detect anomalies, and provide strategic decision support.",
    subSections: [
      {
        title: "Automated Data Ingestion (OCR)",
        content: (
          <div className="space-y-4">
            <p>
              The system will employ the <strong>OCR.space API</strong> to
              transform manual logging into an automated, error-resistant
              workflow. This AI component will bridge the gap between physical
              submeter hardware and the digital platform.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Backend Integration:</strong> The API will receive raw
                images, extract numerical digits, and return structured values
                to the database.
              </li>
              <li>
                <strong>Environmental Robustness:</strong> Server-side
                algorithms effectively handle normalization and noise reduction,
                ensuring accuracy in poor lighting or skewed camera angles.
              </li>
              <li>
                <strong>Efficiency:</strong> This feature ensures that data
                ingestion remains fast, precise, and less susceptible to human
                transcription errors.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Demand Forecasting Engine",
        content: (
          <div className="space-y-4">
            <p>
              The <strong>Gemini API</strong> will be utilized to analyze
              historical consumption records alongside academic event schedules
              to produce future demand projections.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Data Correlation:</strong> By processing longitudinal
                usage data and the university calendar, the engine will identify
                estimated usage patterns.
              </li>
              <li>
                <strong>Strategic Planning:</strong> Strong contextual awareness
                allows the model to provide a proactive outlook on campus
                utility requirements.
              </li>
              <li>
                <strong>Resource Optimization:</strong> These projections will
                assist university administrators in effective long-term resource
                and budget planning.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Anomaly Detection and Alerting",
        content: (
          <div className="space-y-4">
            <p>
              This module will be designed to identify irregularities by
              comparing real-time submeter readings against established
              historical baselines.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>High-Priority Alerts:</strong> The system will
                automatically notify the FMO Coordinator of unusual spikes,
                sudden drops, or abnormal patterns.
              </li>
              <li>
                <strong>Operational Safety:</strong> Identifies potential issues
                like increased pipe pressure or meter malfunctions before they
                escalate.
              </li>
              <li>
                <strong>Computational Logic:</strong> Gemini AI provides the
                performance necessary to handle complex problem-solving across
                diverse campus datasets.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Decision Support Recommendation Engine",
        content: (
          <div className="space-y-4">
            <p>
              An automated engine will synthesize insights from the forecasting
              and anomaly detection modules to provide actionable administrative
              guidance.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Actionable Insights:</strong> Generates suggestions for
                water conservation efforts, maintenance scheduling, and
                monitoring priorities.
              </li>
              <li>
                <strong>Ethical Framework:</strong> The engine will utilize
                responsible AI principles to prevent biased content and ensure
                reliable institutional reporting.
              </li>
              <li>
                <strong>Data-Driven Safety:</strong> Synthesis of water-related
                data ensures that suggestions are grounded in empirical evidence
                to maintain campus reliability.
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
  "Development Tools and Technologies": {
    isParent: true,
    summary:
      "A comprehensive outline of the programming languages, frameworks, and platforms selected to ensure a performant, scalable, and secure institutional water management system.",
    subSections: [
      {
        title: "Programming Languages & Frameworks",
        content: (
          <div className="space-y-4">
            <p>
              The system willutilize <strong>JavaScript</strong> as its primary
              language to facilitate rapid prototyping and flexibility. The
              frontend will be built with <strong>React</strong> and{" "}
              <strong>Tailwind CSS</strong> to deliver a responsive,
              mobile-first experience with high-contrast visuals and custom
              dashboard aesthetics.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>React:</strong> Provides optimized DOM functionality and
                component modularity to ensure secure data silos for different
                stakeholders.
              </li>
              <li>
                <strong>Tailwind CSS:</strong> Employs a utility-first approach
                to establish a unique university brand identity and adaptive UI.
              </li>
              <li>
                <strong>Express.js:</strong> Serves as the backend framework,
                offering a minimalistic, unopinionated architecture that
                supports rapid development cycles.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Backend & Database Technologies",
        content: (
          <div className="space-y-4">
            <p>
              The backend infrastructure will be powered by{" "}
              <strong>Node.js</strong> for high-speed concurrent processing,
              managing up to 30,000 connections efficiently.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Supabase (PostgreSQL):</strong> Acts as the BaaS
                provider, utilizing relational architecture for complex
                analytical queries and high-speed data retrieval.
              </li>
              <li>
                <strong>PostgreSQL:</strong> The primary RDBMS, selected for its
                superior handling of low data latency and ability to process
                millions of records without blocking concurrent users.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "APIs and AI Integration",
        content: (
          <div className="space-y-4">
            <p>
              To bridge the gap between physical hardware and digital
              monitoring, <strong>BATSU-WISE</strong> will integrate specialized
              APIs for automation and intelligence.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>OCR.space API:</strong> Automates digitizing submeter
                photos into machine-readable data, handling low-resolution
                images and inconsistent lighting.
              </li>
              <li>
                <strong>Google Gemini AI:</strong> Powers the analytics engine
                for anomaly detection, consumption predictions, and responsible,
                data-driven recommendations.
              </li>
              <li>
                <strong>REST APIs:</strong> Facilitates high-throughput
                communication between the frontend and backend to support
                near-instantaneous visualizations.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Mobile Optimization & Deployment",
        content: (
          <div className="space-y-4">
            <p>
              Field accessibility and system reliability will be ensured through
              modern deployment and mobile technologies.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Progressive Web App (PWA):</strong> Offers a native-like
                experience with offline operational reliability, allowing GSO
                personnel to utilize camera features effectively.
              </li>
              <li>
                <strong>Vercel:</strong> The primary hosting platform, utilizing
                edge functions to minimize data latency and optimize asset
                delivery.
              </li>
              <li>
                <strong>GitHub:</strong> Used for version control and task
                coordination, maintaining a permanent record of system logic and
                collaborative development.
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
  "Implementation Procedure": {
    isParent: true,
    summary:
      "A detailed six-phase execution plan following Agile methodology to ensure the system is technically flexible and aligned with university operations.",
    subSections: [
      {
        title: "Phase 1 & 2: Research and Design",
        content: (
          <div className="space-y-4">
            <p>
              The project will begin with a deep-dive analysis and the
              establishment of a technical blueprint to ensure all features are
              grounded in institutional needs.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Requirements Gathering:</strong> Conducting interviews
                and observations with FMO and Administration to map manual
                workflows and establish a Prioritized Product Backlog.
              </li>
              <li>
                <strong>System Design:</strong> Developing the architecture and
                PostgreSQL database schema via Supabase. UI/UX wireframes and
                high-fidelity mock-ups are finalized to ensure intuitive
                navigation.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Phase 3: Development Sprints",
        content: (
          <div className="space-y-4">
            <p>
              The system will be built incrementally using{" "}
              <strong>Node.js</strong> and <strong>React</strong> across three
              targeted sprints.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-xs">
                  Sprint 1: Core & Mobile
                </h4>
                <p className="text-xs mt-1">
                  Setup of the secure database, login system, and the PWA
                  featuring <strong>OCR</strong> for automated submeter
                  photo-logging.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-xs">
                  Sprint 2: Centralization
                </h4>
                <p className="text-xs mt-1">
                  Development of the unified digital storage for water data,
                  maintenance logs, and laboratory results to replace scattered
                  records.
                </p>
              </div>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="font-bold text-[#c72321] text-xs">
                  Sprint 3: AI Integration
                </h4>
                <p className="text-xs mt-1">
                  Integration of <strong>Google Gemini API</strong> for
                  forecasting and anomaly detection, alongside interactive
                  dashboards for decision support.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        title: "Phase 4: Testing and Validation",
        content: (
          <div className="space-y-4">
            <p>
              Following Agile principles, modules will undergo rigorous
              evaluation and active client involvement to ensure reliability.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Bi-weekly Consultations:</strong> Stakeholders interact
                with functional prototypes to provide immediate feedback on
                interface logic.
              </li>
              <li>
                <strong>OCR Validation:</strong> Focused testing to ensure high
                data extraction accuracy under various field and lighting
                conditions.
              </li>
              <li>
                <strong>Bug Resolution:</strong> Technical discrepancies will be
                documented and resolved in subsequent cycles to ensure a stable
                system.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Phase 5 & 6: Deployment and Review",
        content: (
          <div className="space-y-4">
            <p>
              The final phases will focus on the formal transition to the
              digital platform and assessing its long-term institutional impact.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Deployment:</strong> The system will be hosted on{" "}
                <strong>Vercel</strong>. Structured orientation sessions train
                personnel on the PWA, AI alerts, and administrative dashboards.
              </li>
              <li>
                <strong>Review and Evaluation:</strong> The live platform will
                be assessed through qualitative and quantitative feedback to
                measure improvements in monitoring efficiency.
              </li>
              <li>
                <strong>Continuous Optimization:</strong> Based on
                sustainability goals and user feedback, refinements will be
                implemented to keep the tool flexible for future enhancements.
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
  "Testing and Evaluation": {
    isParent: true,
    summary:
      "A systematic approach to verifying system reliability through multi-dimensional testing methods and rigorous evaluation metrics.",
    subSections: [
      {
        title: "Testing Methodologies",
        content: (
          <div className="space-y-4">
            <p>
              To ensure institutional value and technical reliability, the
              system will undergo four distinct testing phases under the
              periodic monitoring of the research adviser.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  Functional Testing
                </strong>
                <p className="text-xs mt-1">
                  Verifies that all modules, specifically OCR extraction and the
                  centralized repository, operate according to technical
                  requirements.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  Usability Testing
                </strong>
                <p className="text-xs mt-1">
                  Evaluates the user interface to ensure personnel can navigate
                  core tasks, like interpreting AI recommendations, with minimal
                  friction.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  User Acceptance Testing (UAT)
                </strong>
                <p className="text-xs mt-1">
                  Involves end-users to confirm the system is production-ready
                  and effectively addresses identified operational gaps.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  Performance Testing
                </strong>
                <p className="text-xs mt-1">
                  Assesses stability and responsiveness, particularly the speed
                  of OCR processing and analytics rendering under load.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        title: "Evaluation Metrics",
        content: (
          <div className="space-y-4">
            <p>
              The effectiveness of the testing strategies will be validated
              using four primary metrics to ensure the system meets university
              standards.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-3">
              <li>
                <strong>Accuracy and Correctness:</strong> Measured by the
                percentage of correct OCR readings and the alignment of AI
                forecasts with actual historical consumption.
              </li>
              <li>
                <strong>Response Time:</strong> Focused on the duration of data
                extraction and the rendering speed of complex administrative
                dashboards.
              </li>
              <li>
                <strong>User Satisfaction:</strong> Quantified through weighted
                mean scores from UAT and qualitative feedback regarding the
                transition from manual workflows.
              </li>
              <li>
                <strong>System Performance:</strong> Evaluated based on
                concurrent processing capabilities, data synchronization
                consistency, and platform uptime.
              </li>
            </ul>
            <p className="text-sm italic border-t pt-2">
              All results must undergo formal review and approval by the
              research adviser to guarantee that all technical errors are
              addressed prior to final deployment.
            </p>
          </div>
        ),
      },
    ],
  },
  "Evaluation Methods": {
    isParent: true,
    summary:
      "Statistical and analytical frameworks used to interpret testing data and quantify the system's impact on university water operations.",
    subSections: [
      {
        title: "Quantitative Measurement Tools",
        content: (
          <div className="space-y-4">
            <p>
              The study utilizes a mathematically rigorous approach to translate
              qualitative user feedback into objective metrics.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  Five-Point Likert Scale
                </strong>
                <p className="text-xs mt-1">
                  Used during UAT to measure agreement with operational
                  statements. Ratings range from 5 (Strongly Agree) to 1
                  (Strongly Disagree), focusing on OCR efficiency, data
                  accessibility, and AI reliability.
                </p>
              </div>
              <div className="p-3 border rounded-lg bg-white shadow-sm">
                <strong className="text-[#c72321] text-sm">
                  Weighted Mean
                </strong>
                <p className="text-xs mt-1">
                  Aggregates individual responses into a single value for
                  specific functional areas. This allows researchers to pinpoint
                  which objectives met high-efficiency standards and which
                  require optimization.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-xs border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Weighted Mean Range</th>
                    <th className="border p-2">Verbal Interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">4.50 – 5.00</td>
                    <td className="border p-2">Strongly Agree / Outstanding</td>
                  </tr>
                  <tr>
                    <td className="border p-2">3.50 – 4.49</td>
                    <td className="border p-2">Agree / Satisfactory</td>
                  </tr>
                  <tr>
                    <td className="border p-2">2.50 – 3.49</td>
                    <td className="border p-2">Neutral / Acceptable</td>
                  </tr>
                  <tr>
                    <td className="border p-2">1.00 – 2.49</td>
                    <td className="border p-2">Disagree / Needs Improvement</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        title: "Descriptive Analysis and Data Presentation",
        content: (
          <div className="space-y-4">
            <p>
              Descriptive analysis provides a statistical overview of system
              performance through organized data visualization.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-3">
              <li>
                <strong>Submeter & OCR Performance:</strong> Percentage profiles
                and frequency distributions will illustrate OCR success rates
                and the reduction in processing time compared to manual logging.
              </li>
              <li>
                <strong>Centralized Repository:</strong> Descriptive statistics
                will summarize the volume and categorization of maintenance and
                laboratory data successfully integrated into the system.
              </li>
              <li>
                <strong>Business Analytics & AI:</strong> Accuracy rates for
                consumption comparisons and the frequency of correctly
                identified anomalies will be analyzed to verify leak detection
                precision.
              </li>
              <li>
                <strong>Impact Evaluation:</strong> Tables will compare AI
                projections against actual historical trends, providing
                empirical evidence of the system's ability to improve university
                water operations.
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
  "Ethical Considerations": {
    isParent: true,
    summary:
      "A framework detailing the professional responsibilities and technical safeguards that will be upheld to maintain data integrity and stakeholder trust.",
    subSections: [
      {
        title: "Data Privacy and Confidentiality",
        content: (
          <div className="space-y-4">
            <p>
              In strict adherence to the{" "}
              <strong>Data Privacy Act of 2012</strong>, the researchers will
              implement multi-layered technical safeguards to protect university
              water management data.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Transmission Security:</strong> All communications
                between the web interface and database will be encrypted using{" "}
                <strong>HTTPS/TLS protocols</strong> to prevent unauthorized
                interception.
              </li>
              <li>
                <strong>Access Control:</strong> The system will utilize{" "}
                <strong>Role-Based Access Control (RBAC)</strong> and{" "}
                <strong>Row-Level Security (RLS)</strong> to ensure personnel
                only interact with data within their authorized operational
                scope.
              </li>
              <li>
                <strong>Anonymization:</strong> Data processed by AI modules
                will be stripped of identifying personnel metadata, treating
                submeter logs and consumption records as internal institutional
                assets rather than personal information.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Informed Consent and Participation",
        content: (
          <div className="space-y-4">
            <p>
              The researchers will secure formal informed consent from the
              university administration via a{" "}
              <strong>Memorandum of Agreement (MOA)</strong> before any
              technical activities begin.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Voluntary Engagement:</strong> Stakeholders will
                participate voluntarily in interviews and progress reviews, with
                the right to withdraw at any time without consequences.
              </li>
              <li>
                <strong>Testing Transparency:</strong> Participants in usability
                and User Acceptance Testing (UAT) will be fully briefed on the
                evaluation's objectives.
              </li>
              <li>
                <strong>Anonymity in Research:</strong> No personal identifiers
                will be collected during testing; qualitative feedback and
                scores will be reported in aggregate form to serve as an
                academic resource.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Responsible Use of Artificial Intelligence",
        content: (
          <div className="space-y-4">
            <p>
              The integration of AI for forecasting and anomaly detection will
              be guided by principles of{" "}
              <strong>transparency and ethical accountability</strong>.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li>
                <strong>Human-in-the-Loop:</strong> The system architecture will
                ensure that final operational decisions remain the sole
                prerogative of authorized human administrators.
              </li>
              <li>
                <strong>Decision Support Focus:</strong> AI features will be
                engineered strictly as supplementary intelligence tools,
                operating exclusively on anonymized institutional data.
              </li>
              <li>
                <strong>Algorithmic Transparency:</strong> The interface will
                include descriptive tooltips to explain the logic behind AI
                outputs and communicate inherent model limitations.
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },
};
