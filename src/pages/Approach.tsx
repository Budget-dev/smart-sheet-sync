import Header from "@/components/Header";

const Approach = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">How It Works</h1>
        
        <div className="space-y-8">
          {/* Overview */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              This application uses <strong>jspreadsheet-ce</strong> (Community Edition) — a powerful, 
              open-source JavaScript spreadsheet library. Data persistence is handled through the browser's 
              <strong> localStorage API</strong>, meaning all your edits survive page refreshes without any server or database.
            </p>
          </section>

          {/* Data Flow */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Data Flow</h2>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">1</span>
                <span><strong>Initial Load:</strong> On first visit, road data loads from the bundled JSON file.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">2</span>
                <span><strong>Subsequent Visits:</strong> If localStorage has saved data, it loads that instead (your edits).</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">3</span>
                <span><strong>Auto-Save:</strong> Every edit triggers an immediate save to localStorage.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">4</span>
                <span><strong>Reset:</strong> The "Reset to Original" button clears localStorage and reloads initial data.</span>
              </li>
            </ol>
          </section>

          {/* Full JavaScript Code */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Complete JavaScript Code</h2>
            <p className="text-muted-foreground mb-4">Copy this code to implement localStorage persistence with jspreadsheet-ce v5:</p>
            <pre className="bg-header text-header-foreground p-4 rounded-lg overflow-x-auto text-sm leading-relaxed">
{`import jspreadsheet from "jspreadsheet-ce";
import "jsuites/dist/jsuites.css";
import "jspreadsheet-ce/dist/jspreadsheet.css";
import initialData from "./roadData.json";

const STORAGE_KEY = "roadsheet_data";

// Column definitions
const columns = [
  { type: "text", title: "Section Code", width: 120 },
  { type: "text", title: "Road Name", width: 220 },
  { type: "numeric", title: "Lanes", width: 70 },
  { type: "numeric", title: "Length (m)", width: 100 },
  { type: "dropdown", title: "Surface Type", width: 110, 
    source: ["Asphalt", "Concrete", "Interlock"] },
  { type: "dropdown", title: "Condition", width: 100, 
    source: ["Good", "Fair", "Poor"] },
  { type: "calendar", title: "Last Maintenance", width: 130 },
  { type: "numeric", title: "Cost", width: 110, mask: "#,##0" },
  { type: "checkbox", title: "Warranty", width: 80 },
  { type: "text", title: "Remarks", width: 200 },
];

// Convert JSON objects to array format
const convertToArrayData = (sections) => {
  return sections.map((s) => [
    s.sectionCode,
    s.roadName,
    s.lane,
    s.length,
    s.surfaceType,
    s.condition,
    s.lastMaintenanceDate,
    s.maintenanceCost,
    s.underWarranty,
    s.remarks,
  ]);
};

// Load data: localStorage first, fallback to JSON
const loadData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return convertToArrayData(initialData.roadSections);
    }
  }
  return convertToArrayData(initialData.roadSections);
};

// Initialize spreadsheet
const container = document.getElementById("spreadsheet");
let spreadsheetInstance = null;

const saveToStorage = (worksheet) => {
  try {
    // worksheet is passed by event, or use first worksheet from instance
    const ws = worksheet || spreadsheetInstance?.[0];
    if (ws && typeof ws.getData === "function") {
      const data = ws.getData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      console.log("Saved:", data.length, "rows");
    }
  } catch (e) {
    console.error("Save error:", e);
  }
};

// Create spreadsheet - returns array of worksheets in v5
spreadsheetInstance = jspreadsheet(container, {
  worksheets: [{
    data: loadData(),
    columns,
    tableOverflow: true,
    tableWidth: "100%",
    tableHeight: "500px",
    search: true,
    pagination: 50,
    paginationOptions: [25, 50, 100, 500],
    columnSorting: true,
    columnDrag: true,
    columnResize: true,
    rowDrag: true,
    allowInsertRow: true,
    allowInsertColumn: false,
    allowDeleteRow: true,
    allowDeleteColumn: false,
  }],
  // Event handlers - worksheet is first argument in v5
  onchange: (worksheet) => saveToStorage(worksheet),
  oninsertrow: (worksheet) => saveToStorage(worksheet),
  ondeleterow: (worksheet) => saveToStorage(worksheet),
  onmoverow: (worksheet) => saveToStorage(worksheet),
  onsort: (worksheet) => saveToStorage(worksheet),
});

// Reset to original data
function resetData() {
  if (confirm("Reset all data? This cannot be undone.")) {
    localStorage.removeItem(STORAGE_KEY);
    const ws = spreadsheetInstance?.[0];
    if (ws) {
      ws.setData(convertToArrayData(initialData.roadSections));
      saveToStorage(ws);
    }
  }
}`}
            </pre>
          </section>

          {/* Key Points */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Key Points</h2>
            <pre className="bg-header text-header-foreground p-4 rounded-lg overflow-x-auto text-sm">
{`// 1. jspreadsheet-ce v5 returns ARRAY of worksheets
spreadsheetInstance = jspreadsheet(container, config);
// Access first worksheet: spreadsheetInstance[0]

// 2. Event handlers receive worksheet as FIRST argument
onchange: (worksheet, cell, x, y, value) => { ... }

// 3. Get data from worksheet instance
const data = worksheet.getData();

// 4. Set data on worksheet instance  
worksheet.setData(newDataArray);

// 5. localStorage is synchronous and simple
localStorage.setItem(key, JSON.stringify(data));
const data = JSON.parse(localStorage.getItem(key));`}
            </pre>
          </section>

          {/* Features */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">jspreadsheet-ce Features Used</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Column Sorting", desc: "Click headers to sort ascending/descending" },
                { title: "Search", desc: "Built-in search bar filters all data" },
                { title: "Pagination", desc: "Handle large datasets with 25-500 rows per page" },
                { title: "Cell Types", desc: "Text, numeric, dropdown, calendar, checkbox" },
                { title: "Drag & Drop", desc: "Reorder rows and columns" },
                { title: "Context Menu", desc: "Right-click for insert/delete options" },
                { title: "Copy/Paste", desc: "Excel-compatible clipboard support" },
                { title: "Formulas", desc: "Basic formula parsing enabled" },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-accent mt-2" />
                  <div>
                    <p className="font-medium text-foreground">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Why localStorage */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Why localStorage?</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-success">✓</span>
                <span>No server required — works offline</span>
              </li>
              <li className="flex gap-2">
                <span className="text-success">✓</span>
                <span>Instant saves — no network latency</span>
              </li>
              <li className="flex gap-2">
                <span className="text-success">✓</span>
                <span>Simple implementation — minimal code</span>
              </li>
              <li className="flex gap-2">
                <span className="text-warning">⚠</span>
                <span>Data is browser-specific (not synced across devices)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-warning">⚠</span>
                <span>~5MB limit — sufficient for most spreadsheet data</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Approach;
