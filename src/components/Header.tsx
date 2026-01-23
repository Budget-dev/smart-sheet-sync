import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="bg-header text-header-foreground px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              <circle cx="8" cy="6" r="1" fill="currentColor" />
              <circle cx="12" cy="12" r="1" fill="currentColor" />
              <circle cx="16" cy="18" r="1" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-tight">RoadSheet</span>
        </Link>
        
        <nav className="flex gap-6">
          <Link 
            to="/" 
            className={`text-sm font-medium transition-colors hover:text-primary-foreground/80 ${
              location.pathname === "/" ? "text-primary-foreground" : "text-header-foreground/70"
            }`}
          >
            Spreadsheet
          </Link>
          <Link 
            to="/approach" 
            className={`text-sm font-medium transition-colors hover:text-primary-foreground/80 ${
              location.pathname === "/approach" ? "text-primary-foreground" : "text-header-foreground/70"
            }`}
          >
            How It Works
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
