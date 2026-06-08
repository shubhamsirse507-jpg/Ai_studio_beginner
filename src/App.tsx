import React, { useState, useEffect } from "react";
import { 
  Newspaper, 
  MapPin, 
  Calendar, 
  Clock, 
  ChevronRight, 
  User, 
  Key, 
  Home, 
  ArrowLeft,
  Volume2
} from "lucide-react";

// Types for routing/view selection
type ViewState = "home" | "maharashtra" | "gujarat" | "rajasthan" | "login";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>("home");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [loginAlert, setLoginAlert] = useState<string | null>(null);

  // Live real-time clock indicator for current edition
  useEffect(() => {
    const update = () => {
      const live = new Date().toLocaleString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
      setCurrentTime(live);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  // Intercept the anchor link clicks to switch pages asynchronously 
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, view: ViewState) => {
    e.preventDefault();
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simulated Login Toast implementing exact user checkLogin script
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Correct Login Details
    const correctEmail = "admin@gmail.com";
    const correctPassword = "12345";

    // If Else Logic
    if (email === correctEmail && password === correctPassword) {
      try {
        alert("Login Successful");
      } catch (err) {
        console.warn("alert blocked by iframe sandbox restriction:", err);
      }
      setLoginAlert("Login Successful");
      
      // Open next page: in this React SPA, it is the home view
      setCurrentView("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      try {
        alert("Wrong Email or Password");
      } catch (err) {
        console.warn("alert blocked by iframe sandbox restriction:", err);
      }
      setLoginAlert("Wrong Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-850 font-sans flex flex-col antialiased">
      
      {/* BRANDING HEADER - Flexbox Row responsive */}
      <header className="bg-white border-b border-amber-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
            
            {/* Logo area */}
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => setCurrentView("home")}
              id="header-logo"
            >
              <div className="bg-amber-600 text-white p-2.5 rounded-lg shadow-xs flex items-center justify-center">
                <Newspaper className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">
                  Mharashtra, Gujarat & Rajasthan <span className="text-amber-600">News Portal</span>
                </h1>
                <p className="text-xxs font-mono text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                  Simple, Clean Flexbox Responsive Layout
                </p>
              </div>
            </div>

            {/* Time Indicator & Live Status */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center text-xs text-slate-600 bg-slate-100 py-1.5 px-3 rounded-full font-mono font-medium">
                <Clock className="w-3.5 h-3.5 mr-1.5 text-amber-600 animate-pulse" />
                <span>{currentTime || "Initializing Clock..."}</span>
              </div>
              
              {/* Quick Jump Bar */}
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button 
                  onClick={() => setCurrentView("home")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    currentView === "home" ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => setCurrentView("maharashtra")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    currentView === "maharashtra" ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-maharashtra"
                >
                  Maharashtra
                </button>
                <button 
                  onClick={() => setCurrentView("gujarat")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    currentView === "gujarat" ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-gujarat"
                >
                  Gujarat
                </button>
                <button 
                  onClick={() => setCurrentView("rajasthan")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    currentView === "rajasthan" ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-rajasthan"
                >
                  Rajasthan
                </button>
                <button 
                  onClick={() => setCurrentView("login")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    currentView === "login" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-login"
                >
                  Login Portal
                </button>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* PORTAL MAIN CONTENT FRAME */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ======================================= */}
        {/* HOME VIEW: New_Site.html                */}
        {/* ======================================= */}
        {currentView === "home" && (
          <div className="animate-fade-in flex flex-col gap-6" id="home-view">
            
            {/* Top Title Section */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center">
              <h1 className="text-3xl md:text-5xl font-black text-slate-950 uppercase tracking-tight mb-2">
                Mharashtra New&apos;s
              </h1>
              <h3 className="px-4 py-1 bg-amber-50 text-amber-700 font-mono text-xs uppercase tracking-widest font-black rounded-full border border-amber-200">
                Home Page
              </h3>
            </div>

            {/* FLEXBOX RESPONSIVE GRID - 2 Columns */}
            <div className="flex flex-col lg:flex-row gap-6 w-full">
              
              {/* Card A: Maharashtra News Link */}
              <div className="flex-1 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-full rounded-xl overflow-hidden aspect-video bg-slate-100 mb-5 border border-slate-100">
                    <img 
                      src="maha-1777858521-4149112498.webp" 
                      alt="" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                  </div>
                  <h4 className="text-xs font-mono font-black uppercase text-amber-600 tracking-wider mb-1">State Highlights</h4>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Maharashtra State News & Police Archive</h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Access historical logs of police outposts since 1661, structural developments, coastal security timelines, and Mumbai headquarters history.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <a 
                    href="Mhanew.html"
                    onClick={(e) => handleLink(e, "maharashtra")}
                    className="inline-flex w-full items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-2xs cursor-pointer pointer-events-auto"
                    id="link-to-maharashtra"
                  >
                    Mharashtra News &rarr;
                  </a>
                </div>
              </div>

              {/* Card B: Gujarat News Link */}
              <div className="flex-1 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-full rounded-xl overflow-hidden aspect-video bg-slate-100 mb-5 border border-slate-100">
                    <img 
                      src="RTE-Gujarat-2026-Latest-Update-Jan-768x574-280021843.jpg" 
                      alt="" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                  </div>
                  <h4 className="text-xs font-mono font-black uppercase text-teal-600 tracking-wider mb-1">Electoral Records</h4>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Gujarat Legislative Assembly election</h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Review state-level democratic voting trends from 1985 until 2026, simple majorities, seat shares, and Chief Minister configurations.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <a 
                    href="Gujarat.html"
                    onClick={(e) => handleLink(e, "gujarat")}
                    className="inline-flex w-full items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-2xs cursor-pointer pointer-events-auto"
                    id="link-to-gujarat"
                  >
                    Gujrat News &rarr;
                  </a>
                </div>
              </div>

            </div>

            {/* Card C: Rajasthan Budget Outpost */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center gap-6">
              <div className="md:w-1/3 w-full rounded-xl overflow-hidden aspect-video bg-slate-100 border border-slate-150">
                <img 
                  src="Rajasthan-Budget-2026-3-1-107823352.webp" 
                  alt="" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <span className="bg-slate-100 text-slate-700 text-xxs font-mono font-bold px-2.5 py-1 rounded-sm w-fit uppercase">
                  Rajasthan Outlay
                </span>
                <h4 className="text-lg font-bold text-slate-900 mt-2">Rajasthan Budget allocations 2026</h4>
                <p className="text-sm text-slate-500 mt-1">
                  Budget allotments, infrastructure plans, and strategic welfare updates across neighboring state corridors.
                </p>
              </div>
              <div className="flex-shrink-0 flex items-center gap-3">
                <button 
                  onClick={() => {
                    setCurrentView("rajasthan");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-650 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer pointer-events-auto"
                  id="home-link-to-rajasthan"
                >
                  Rajasthan News &rarr;
                </button>
                <button 
                  onClick={() => setCurrentView("login")}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer pointer-events-auto"
                >
                  Admin Member Login
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* MAHARASHTRA VIEW: Mhanew.html           */}
        {/* ======================================= */}
        {currentView === "maharashtra" && (
          <div className="animate-fade-in flex flex-col gap-6" id="maharashtra-view">
            
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between">
              <a 
                href="New_Site.HTML" 
                onClick={(e) => handleLink(e, "home")}
                className="inline-flex items-center text-xs font-bold text-amber-600 hover:text-amber-800 uppercase tracking-widest bg-amber-50 hover:bg-amber-100 px-3.5 py-2 rounded-lg border border-amber-200"
                id="back-home-mh"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> &lt; Go to Home Page
              </a>
              <span className="text-xxs font-mono text-slate-400 uppercase tracking-wider bg-slate-100 py-1 px-2.5 rounded-sm">
                Document: Mhanew.html
              </span>
            </div>

            {/* MAIN ARTICLE HEADER */}
            <div className="border-l-4 border-amber-500 pl-4 py-1.5 mt-2">
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">
                <u>Mharashtra News</u>
              </h1>
            </div>

            {/* TABLE-BASED RESPONSIVE ENVELOPE (Preserving original table structure, but styled with clean flex/block layout inside td for perfect responsiveness) */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm p-4 md:p-8">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="flex flex-col gap-8">
                    <td className="p-0 block">
                      
                      {/* Section 1: Bharti */}
                      <div className="border-b border-slate-100 pb-6 mb-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-orange-150 text-orange-800 text-xxs font-bold px-2 py-0.5 rounded-xs uppercase tracking-wide">
                            Official Notification
                          </span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">Mharashtra Police Bharti</h2>
                        
                        <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4">
                          <img 
                            src="d:\New Site\OIP-4039259873.jpg" 
                            alt="" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1200&q=80";
                            }}
                          />
                        </div>

                        {/* Text Paragraph */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 mb-4">
                          <p className="text-sm md:text-base text-slate-700 leading-relaxed font-serif">
                            Maharashtra Police Bharti represents the state law enforcement's official recruitment initiative. This drive seeks to enlist eligible candidates into the Maharashtra Police force across various administrative districts, outlining fitness criteria, physical examinations, and written test schedules under official department boards.
                          </p>
                        </div>
                      </div>

                    </td>
                    
                    {/* List item wrapper from original code */}
                    <td className="p-0 block">
                      <div className="space-y-6">
                        
                        {/* History list */}
                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                          <ul className="space-y-4">
                            <li>
                              <h3 className="text-lg font-black text-slate-950 flex items-center gap-2 border-b border-slate-250 pb-2 mb-3">
                                <span className="h-3 w-3 bg-amber-500 rounded-sm"></span> History Of Outpost Services
                              </h3>
                            </li>
                            <li>
                              <p className="text-sm md:text-base text-slate-700 leading-relaxed font-serif">
                                During the 17th century (until 1655), the area of present-day Mumbai was under Portuguese control. The Portuguese formed a basic law enforcement structure in this area with the establishment of a Police outpost in 1661.[8]
                              </p>
                            </li>
                          </ul>
                        </div>

                        {/* State list */}
                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                          <ul className="space-y-3">
                            <li>
                              <h3 className="text-lg font-black text-slate-950 flex items-center gap-2 border-b border-slate-250 pb-2 mb-3">
                                <span className="h-3 w-3 bg-teal-600 rounded-sm"></span> State Boundaries & Demographics
                              </h3>
                            </li>
                            <li>
                              <p className="text-sm md:text-base text-slate-700 leading-relaxed font-serif">
                                Maharashtra is a state in the western peninsular region of India occupying a substantial portion of the Deccan Plateau. It is bordered by the Arabian Sea to the west, the Indian states of Karnataka and Goa to the south, Telangana to the southeast and Chhattisgarh to the east, Gujarat and Madhya Pradesh to the north, and the Indian union territory of Dadra and Nagar Haveli and Daman and Diu to the northwest.[20] Maharashtra is the second-most populous state in India, the third-most populous country subdivision in South Asia, and the fourth-most populous in the world.
                              </p>
                            </li>
                          </ul>
                        </div>

                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>

              {/* Outside list elements of original table architecture */}
              <div className="mt-8 pt-8 border-t border-slate-200 space-y-8">
                
                {/* HQ Section */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">Maharashtra Police Headquarters</h2>
                  <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4">
                    <img 
                      src="mumbai-india-maharashtra-police-headquarters-in-mumbai-3BFFMBM-3191606965.jpg" 
                      alt="" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80";
                      }}
                    />
                  </div>
                  <p className="text-sm md:text-base text-slate-700 leading-relaxed font-serif">
                    The Maharashtra Police Headquarters is in a Grade I listed its heritage building that was built between 1872 and 1876 and designed by Frederick William Stevens (who designed the Victoria Terminus). During the British Raj, it served as the Royal Alfred Sailors&apos; Home, named after Prince Alfred, the second son of Queen Victoria and Prince Albert, who visited Bombay in 1870. The building was used to house sick European sailors. After 1928, it served as the Legislative Assembly and then the Bombay Council Hall until 1982, when the Maharashtra Police moved into the building.
                  </p>
                </div>

                {/* Video section from original code - rendered responsively inside simple clean flex column */}
                <div className="bg-slate-950 p-6 rounded-xl text-white shadow-md">
                  <span className="bg-red-600 text-white text-xxs font-mono font-black uppercase px-2.5 py-1 rounded-sm animate-pulse mb-3 inline-block">
                    LIVE NEWS BROADCAST
                  </span>
                  
                  {/* YouTube Embed Player replacing the raw video tag for perfect functional loading in browser */}
                  <div className="w-full aspect-video rounded-lg overflow-hidden bg-black border border-slate-800 mb-4">
                    <iframe 
                      className="w-full h-full border-0"
                      src="https://www.youtube.com/embed/MGmYnsgNhaM" 
                      title="Marathi Breaking News LIVE" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  </div>

                  <p className="text-xs text-slate-400 font-mono flex items-center justify-between">
                    <span>Source: YouTube Interactive Webcast Feed</span>
                    <span className="text-amber-400 font-bold">Sound Available On Player</span>
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* GUJARAT VIEW: Gujarat.html              */}
        {/* ======================================= */}
        {currentView === "gujarat" && (
          <div className="animate-fade-in flex flex-col gap-6" id="gujarat-view">
            
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between">
              <a 
                href="New_Site.HTML" 
                onClick={(e) => handleLink(e, "home")}
                className="inline-flex items-center text-xs font-bold text-teal-600 hover:text-teal-800 uppercase tracking-widest bg-teal-50 hover:bg-teal-100 px-3.5 py-2 rounded-lg border border-teal-200"
                id="back-home-gj"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> &lt; Go to Home Page
              </a>
              <span className="text-xxs font-mono text-slate-400 uppercase tracking-wider bg-slate-100 py-1 px-2.5 rounded-sm">
                Document: Gujarat.html
              </span>
            </div>

            {/* MAIN ARTICLE HEADER */}
            <div className="border-l-4 border-teal-600 pl-4 py-1.5 mt-2">
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">
                <u>Gujarat New&apos;s</u>
              </h1>
            </div>

            {/* TABLE CONTAINER */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm p-4 md:p-8">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="flex flex-col gap-8">
                    
                    {/* Article Block A */}
                    <td className="p-0 block">
                      <div className="border-b border-slate-100 pb-6 mb-6">
                        <span className="bg-teal-100 text-teal-800 text-xxs font-bold px-2.5 py-1 rounded-sm uppercase tracking-wide inline-block mb-3">
                          Election Archive 2026 Edition
                        </span>
                        
                        <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">
                          2026 Gujarat Legislative Assembly election
                        </h2>

                        <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4 border border-slate-150">
                          <img 
                            src="d:\New Site\OIP-3573978917.jpg" 
                            alt="" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80";
                            }}
                          />
                        </div>

                        {/* Article Text Content */}
                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-serif text-sm md:text-base text-slate-700 leading-relaxed space-y-4">
                          <p>
                            The 2017 Gujarat Legislative Assembly Election was held on 9 December 2017 and 14 December 2017 in the Indian state of Gujarat to elect the Members of Legislative Assembly (MLA). The votes were counted on 18 December.
                          </p>
                          <p className="bg-teal-50 border-l-3 border-teal-500 p-3 rounded-r-lg font-sans font-semibold text-teal-950 text-xs text-slate-800">
                            All 182 members of the 14th Gujarat Legislative Assembly were elected with the leader of the largest party or coalition expected to become the next chief minister.
                          </p>
                          <p>
                            The incumbent Bharatiya Janata Party obtained a simple majority with an increase in the vote share. Despite suffering a decrease in the number of seats, the incumbent government retained a simple majority in the house. The vote share and number of seats for Congress increased from the previous election in 2012. This was the highest number of seats won by the Congress in the last 32 years (after the 1985 election, in which Congress won 149 seats). The next election was held in December 2022.
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Article Block B */}
                    <td className="p-0 block">
                      <div>
                        <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">
                          2002 Gujarat Legislative Assembly election
                        </h2>
                        
                        <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4 border border-slate-150">
                          <img 
                            src="d:\New Site\RTE-Gujarat-2026-Latest-Update-Jan-768x574-280021843.jpg" 
                            alt="" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80";
                            }}
                          />
                        </div>

                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                          <h4 className="text-xs font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider">Historical Context Map</h4>
                          <p className="text-sm font-serif text-slate-600 leading-relaxed">
                            Primary analysis maps showing electoral alignments, polling density records, and central governmental infrastructure schemes drafted under strategic 2002 mandates.
                          </p>
                        </div>
                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* RAJASTHAN VIEW: Rajasthan.html          */}
        {/* ======================================= */}
        {currentView === "rajasthan" && (
          <div className="animate-fade-in flex flex-col gap-6" id="rajasthan-view">
            
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between">
              <button 
                onClick={() => {
                  setCurrentView("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center text-xs font-bold text-amber-600 hover:text-amber-800 uppercase tracking-widest bg-amber-50 hover:bg-amber-100 px-3.5 py-2 rounded-lg border border-amber-200 cursor-pointer pointer-events-auto animate-fade-in"
                id="back-home-rj"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> &lt; Go to Home Page
              </button>
              <span className="text-xxs font-mono text-slate-400 uppercase tracking-wider bg-slate-100 py-1 px-2.5 rounded-sm">
                Document: Rajasthan.html
              </span>
            </div>

            {/* MAIN ARTICLE HEADER */}
            <div className="border-l-4 border-amber-500 pl-4 py-1.5 mt-2">
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">
                <u>Rajasthan News</u>
              </h1>
            </div>

            {/* TABLE CONTAINER - Preserving the beautiful news layout table structure with modern flex blocks */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm p-4 md:p-8">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="flex flex-col gap-8">
                    
                    {/* Article Block A: Budget Outlay */}
                    <td className="p-0 block">
                      <div className="border-b border-slate-100 pb-6 mb-6">
                        <span className="bg-amber-100 text-amber-800 text-xxs font-bold px-2.5 py-1 rounded-sm uppercase tracking-wide inline-block mb-3">
                          Budget outlay 2026 Edition
                        </span>
                        
                        <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">
                          Rajasthan State Budget allocations & Infrastructure plans
                        </h2>

                        <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4 border border-slate-150">
                          <img 
                            src="Rajasthan-Budget-2026-3-1-107823352.webp" 
                            alt="" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80";
                            }}
                          />
                        </div>

                        {/* Article Text Content */}
                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-serif text-sm md:text-base text-slate-700 leading-relaxed space-y-4">
                          <p>
                            The Government of Rajasthan announced its state budget outlay for the Year 2026, launching revolutionary milestones in smart corridor connectivity, agricultural subsidies, and clean water access across western districts.
                          </p>
                          <p className="bg-amber-50 border-l-3 border-amber-500 p-3 rounded-r-lg font-sans font-semibold text-amber-950 text-xs">
                            With structured capital expenditures focused on green energy transmission systems, Rajasthan aims to fortify its position as India&apos;s leading solar power producer.
                          </p>
                          <p>
                            Key target investments include the enlargement of regional highway grids connecting Jaipur, Jodhpur, and Udaipur, along with direct community banking provisions for rural cooperatives. Local municipalities will see direct support for urban heritage preservation projects to bolster responsible tourism frameworks.
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Article Block B: Tourism and Heritage Progress */}
                    <td className="p-0 block">
                      <div>
                        <h2 className="text-xl md:text-2xl font-black text-slate-950 mb-3">
                          Preserving Desert Heritage: Tourism and Cultural Infrastructure
                        </h2>
                        
                        <div className="rounded-xl overflow-hidden aspect-video md:h-96 w-full bg-slate-100 mb-4 border border-slate-150">
                          <img 
                            src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80" 
                            alt="Rajasthan Desert and Fort Architecture" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-serif text-sm text-slate-600 space-y-3">
                          <h4 className="text-xs font-mono font-bold text-amber-600 mb-1 uppercase tracking-wider">Heritage Revival Initiative</h4>
                          <p>
                            An extensive revival scheme has been rolled out to safeguard pre-independent architectural marvels across the Mewar and Marwar region, establishing advanced visual signage, visitor protection, and electric transit lines for major desert fortress complexes.
                          </p>
                        </div>
                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* LOGIN VIEW: Login.html                  */}
        {/* ======================================= */}
        {currentView === "login" && (
          <div className="animate-fade-in py-12 flex flex-col items-center justify-center min-h-[60vh] rounded-3xl border border-amber-200 p-4 md:p-8" id="login-view" style={{ backgroundColor: "beige" }}>
            
            {loginAlert && (
              <div id="login-alert-box" className={`mb-6 p-4 max-w-sm w-full text-center font-bold text-sm rounded-lg shadow-sm border ${
                loginAlert === "Login Successful" 
                  ? "bg-green-100 border-green-350 text-green-800" 
                  : "bg-red-100 border-red-300 text-red-900 animate-pulse"
              }`}>
                {loginAlert}
              </div>
            )}

            {/* Exact original table design, rendered with requested dimensions and elements for complete intent fidelity */}
            <div className="w-full overflow-x-auto flex justify-center">
              <table border={2} height="200" width="700" className="bg-white border-2 border-slate-400 max-w-full text-slate-900" style={{ borderCollapse: 'separate' }}>
                <tbody>
                  <tr>
                    <td className="p-6 md:p-10">
                      
                      <form onSubmit={handleLoginSubmit}>
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-900">
                          Maharashtra News Portal Login
                        </h2>

                        <div className="mb-4">
                          <label className="block text-sm font-semibold mb-1 text-slate-800">
                            Enter Your Email:*
                          </label>
                          <input 
                            type="email" 
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your Email.." 
                            required
                            className="w-full md:w-3/4 max-w-md px-3 py-2 border border-slate-300 rounded-sm bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>

                        <div className="mb-4">
                          <label className="block text-sm font-semibold mb-1 text-slate-800">
                            Enter Your Password:*
                          </label>
                          <input 
                            type="password" 
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password.." 
                            required
                            className="w-full md:w-3/4 max-w-md px-3 py-2 border border-slate-300 rounded-sm bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>

                        {/* Login Button with exact requested orange styling, plus a Return Home Option */}
                        <div className="flex flex-wrap items-center gap-4 mt-6">
                          <button 
                            type="submit"
                            style={{
                              backgroundColor: "orange",
                              color: "white",
                              padding: "8px 16px",
                              border: "none",
                              cursor: "pointer",
                              fontWeight: "bold"
                            }}
                          >
                            Login
                          </button>
                          
                          <button
                            type="button"
                            onClick={(e) => {
                              setCurrentView("home");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="text-xs text-slate-600 hover:text-slate-900 underline font-semibold transition-all cursor-pointer"
                          >
                            Return to News Feed
                          </button>
                        </div>
                      </form>

                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER - Simple Clean Flex Layout */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-2.5 w-2.5 bg-amber-500 rounded-full"></span>
              <span className="font-extrabold text-white text-sm uppercase tracking-wider font-mono">
                Mharashtra, Gujarat & Rajasthan News Desk
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-md font-medium">
              Regional news portal containing official legislative collections, budgets, and state updates. Optimized with a clean, responsive Flexbox layout.
            </p>
          </div>

          {/* Navigtion Links */}
          <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-400">
            <button onClick={() => setCurrentView("home")} className="hover:text-amber-500 transition-colors">Home Page</button>
            <span>•</span>
            <button onClick={() => setCurrentView("maharashtra")} className="hover:text-amber-500 transition-colors">Maharashtra News</button>
            <span>•</span>
            <button onClick={() => setCurrentView("gujarat")} className="hover:text-amber-500 transition-colors">Gujarat News</button>
            <span>•</span>
            <button onClick={() => setCurrentView("rajasthan")} className="hover:text-amber-500 transition-colors">Rajasthan News</button>
            <span>•</span>
            <button onClick={() => setCurrentView("login")} className="hover:text-amber-500 transition-colors">Portal Login</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
