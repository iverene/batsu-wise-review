// src/data/manuscript.jsx
export const MANUSCRIPT_DATA = {
  "Introduction": {
    content: (
      <div className="space-y-4">
        <p>The <strong>Introduction</strong> sets the stage for the research...</p>
        <ul className="list-disc pl-5">
          <li>Automated tracking</li>
          <li>Digital memorization</li>
        </ul>
      </div>
    ),
    image: "https://example.com/flowchart.png"
  },
  "Problem Statement": {
    content: (
      <div className="space-y-4">
        <p>Current review methods are <u>inefficient</u> and prone to error.</p>
        <table className="w-full border text-sm">
          <tr className="bg-gray-100"><th>Method</th><th>Drawback</th></tr>
          <tr><td>Manual</td><td>Slow</td></tr>
        </table>
      </div>
    )
  }
  // Add 50 more sections here without bloating the UI code!
};