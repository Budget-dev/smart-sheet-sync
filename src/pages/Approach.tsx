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

          {/* Key Code */}
          <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Key Implementation</h2>
            <pre className="bg-header text-header-foreground p-4 rounded-lg overflow-x-auto text-sm">
{`// Load: localStorage first, fallback to JSON
const loadData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  return convertToArrayData(initialData);
};

// Save on any change
jspreadsheet(container, {
  data: loadData(),
  onchange: () => saveToLocalStorage(),
  onsort: () => saveToLocalStorage(),
  oninsertrow: () => saveToLocalStorage(),
  ondeleterow: () => saveToLocalStorage(),
});`}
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
