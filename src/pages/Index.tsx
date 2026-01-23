import Header from "@/components/Header";
import RoadSpreadsheet from "@/components/RoadSpreadsheet";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="p-6 max-w-[1600px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Road Infrastructure Data</h1>
          <p className="text-muted-foreground mt-1">
            Edit cells directly. All changes auto-save to your browser.
          </p>
        </div>
        <RoadSpreadsheet />
      </main>
    </div>
  );
};

export default Index;
