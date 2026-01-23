import { useRef, useEffect, useState } from "react";
import jspreadsheet from "jspreadsheet-ce";
import "jsuites/dist/jsuites.css";
import "jspreadsheet-ce/dist/jspreadsheet.css";
import initialData from "@/data/roadData.json";

const STORAGE_KEY = "roadsheet_data";

// Column definitions for road data
const columns = [
  { type: "text" as const, title: "Section Code", width: 120 },
  { type: "text" as const, title: "Road Name", width: 220 },
  { type: "numeric" as const, title: "Lanes", width: 70 },
  { type: "numeric" as const, title: "Length (m)", width: 100 },
  { type: "dropdown" as const, title: "Surface Type", width: 110, source: ["Asphalt", "Concrete", "Interlock"] },
  { type: "dropdown" as const, title: "Condition", width: 100, source: ["Good", "Fair", "Poor"] },
  { type: "calendar" as const, title: "Last Maintenance", width: 130 },
  { type: "numeric" as const, title: "Cost", width: 110, mask: "#,##0" },
  { type: "checkbox" as const, title: "Warranty", width: 80 },
  { type: "text" as const, title: "Remarks", width: 200 },
];

// Convert road data object to array format for jspreadsheet
const convertToArrayData = (sections: typeof initialData.roadSections) => {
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

// Load data: localStorage first, fallback to initial JSON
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

const RoadSpreadsheet = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spreadsheetRef = useRef<any>(null);
  const [lastSaved, setLastSaved] = useState<string>("");

  // Save to localStorage
  const saveData = () => {
    if (spreadsheetRef.current?.worksheets?.[0]) {
      const data = spreadsheetRef.current.worksheets[0].getData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setLastSaved(new Date().toLocaleTimeString());
    }
  };

  useEffect(() => {
    if (containerRef.current && !spreadsheetRef.current) {
      const data = loadData();
      
      spreadsheetRef.current = jspreadsheet(containerRef.current, {
        worksheets: [{
          data,
          columns,
          tableOverflow: true,
          tableWidth: "100%",
          tableHeight: "calc(100vh - 220px)",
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
          allowRenameColumn: false,
        }],
        onchange: saveData,
        oninsertrow: saveData,
        ondeleterow: saveData,
        onmoverow: saveData,
        onsort: saveData,
      });

      // Initial save timestamp
      setLastSaved(new Date().toLocaleTimeString());
    }

    return () => {
      if (spreadsheetRef.current?.el) {
        spreadsheetRef.current.el.innerHTML = "";
        spreadsheetRef.current = null;
      }
    };
  }, []);

  const handleReset = () => {
    if (confirm("Reset all data to original? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      if (spreadsheetRef.current?.worksheets?.[0]) {
        spreadsheetRef.current.worksheets[0].setData(convertToArrayData(initialData.roadSections));
        saveData();
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {initialData.roadSections.length.toLocaleString()} road sections loaded
          </span>
          {lastSaved && (
            <span className="text-xs text-success flex items-center gap-1">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              Auto-saved at {lastSaved}
            </span>
          )}
        </div>
        <button
          onClick={handleReset}
          className="px-4 py-2 text-sm bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
        >
          Reset to Original
        </button>
      </div>
      
      <div ref={containerRef} className="rounded-lg overflow-hidden shadow-sm" />
    </div>
  );
};

export default RoadSpreadsheet;
