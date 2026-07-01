import React, { useState, useEffect } from "react";
import { 
  Leaf, 
  Terminal, 
  LineChart, 
  Sparkles, 
  Navigation, 
  ExternalLink,
  BookOpen
} from "lucide-react";
import { Message, AgentStep, SimulationState, PilotStats, Booking, Collector } from "./types";
import LandingPage from "./components/LandingPage";
import AgentConsole from "./components/AgentConsole";
import PilotDashboard from "./components/PilotDashboard";

export default function App() {
  const [activeView, setActiveView] = useState<"landing" | "agent" | "dashboard">("landing");
  
  // Chat console states
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg_init",
      sender: "agent",
      content: "👋 **Welcome to ScrapKart AI Agent!**\n\nI am your automated waste-collection assistant for Indian cities. I leverage Gemini Multimodal Vision and geo-dispatch tools to help you classify, quote, and recycle scrap in seconds.\n\n**How would you like to start?**\n1. 📸 **Upload a photo** of your scrap using the camera icon below (or select one of our preloaded presets).\n2. ✍️ Or **type a description** of what you'd like to recycle (e.g., \"I have a stack of old newspapers and corrugated cardboard boxes on College Road, Nashik\").",
      timestamp: new Date().toISOString()
    }
  ]);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [simState, setSimState] = useState<SimulationState>({});
  
  // Dashboard & global telemetry states
  const [pilotStats, setPilotStats] = useState<PilotStats>({
    totalScrapCollectedKg: 12480,
    totalPayoutsDisbursed: 184250,
    totalPickupsCompleted: 642,
    activeVerifiedCollectors: 18,
    co2OffsetKg: 3490
  });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [collectors, setCollectors] = useState<Collector[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [fallbackWarning, setFallbackWarning] = useState<string | null>(null);

  // User simulated geo coordinates (centered around College Road, Nashik)
  const userLocation = { lat: 19.9982, lng: 73.7825 };

  // Fetch metrics on mount and when view is toggled to dashboard
  const fetchMetrics = async (isRefreshing = false) => {
    if (isRefreshing) setRefreshing(true);
    try {
      const res = await fetch("/api/metrics");
      if (res.ok) {
        const data = await res.json();
        if (data.stats) setPilotStats(data.stats);
        if (data.bookings) setBookings(data.bookings);
        if (data.collectors) setCollectors(data.collectors);
      }
    } catch (err) {
      console.error("Failed to fetch Nashik pilot metrics:", err);
    } finally {
      if (isRefreshing) setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  useEffect(() => {
    if (activeView === "dashboard") {
      fetchMetrics();
    }
  }, [activeView]);

  // Clear chat logs
  const handleClearChat = () => {
    setMessages([
      {
        id: `msg_${Date.now()}`,
        sender: "agent",
        content: "🧹 Chat cleared! What scrap items are we recycling next? Photograph your scrap or input a description to request a quote.",
        timestamp: new Date().toISOString()
      }
    ]);
    setSteps([]);
    setSimState({});
    setFallbackWarning(null);
  };

  // Send message handler to server
  const handleSendMessage = async (text: string, base64Image?: string) => {
    // 1. Append user message to history
    const userMsgId = `user_${Date.now()}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      content: text || "Classified scrap photo attached",
      timestamp: new Date().toISOString(),
      image: base64Image
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // Expose the last 6 messages to keep context window compact & performant
      const recentHistory = updatedMessages.slice(-6).map((msg) => ({
        sender: msg.sender,
        content: msg.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: recentHistory,
          currentImage: base64Image || null,
          location: userLocation
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        // Append Agent Response text
        const agentMsg: Message = {
          id: `agent_${Date.now()}`,
          sender: "agent",
          content: data.text || "I was able to process your scrap details. Let me verify the nearest available collectors.",
          timestamp: new Date().toISOString()
        };

        setMessages((prev) => [...prev, agentMsg]);
        
        // Update live-updating telemetry steps & simulation states
        if (data.steps) setSteps(data.steps);
        if (data.simState) {
          setSimState((prev) => ({ ...prev, ...data.simState }));
          
          // If stats or bookings are updated as result of a confirmed dispatch, synchronize them
          if (data.simState.metrics) {
            setPilotStats(data.simState.metrics);
          }
        }
        
        // Show warnings if key is missing (fallback rule engine running)
        if (data.fallbackWarning) {
          setFallbackWarning(data.fallbackWarning);
        } else {
          setFallbackWarning(null);
        }
      } else {
        throw new Error("Server returned error status.");
      }
    } catch (err: any) {
      console.error("Communication with ScrapKart API failed:", err.message);
      // Fail gracefully: show local alert
      const errorMsg: Message = {
        id: `agent_err_${Date.now()}`,
        sender: "agent",
        content: "⚠️ **System Communication Error:** I was unable to connect to the backend agent service. Please verify that the development server has successfully compiled and is active.",
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      // Synchronize latest telemetry dashboard records
      fetchMetrics();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Global Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 backdrop-blur-md bg-white/95 px-6 py-4 flex items-center justify-between">
        
        {/* Brand identity */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveView("landing")}>
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-xs">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-base text-slate-900 tracking-tight flex items-center gap-1.5 leading-none">
              ScrapKart <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide">AI Agent</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium font-mono mt-0.5">NASHIK_PILOT_2026</p>
          </div>
        </div>

        {/* Navigation tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveView("landing")}
            id="nav-landing"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeView === "landing" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Product Overview
          </button>
          
          <button
            onClick={() => setActiveView("agent")}
            id="nav-agent"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeView === "agent" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Interactive Chat Agent
          </button>

          <button
            onClick={() => setActiveView("dashboard")}
            id="nav-dashboard"
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeView === "dashboard" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Nashik Admin Dashboard
          </button>
        </nav>

        {/* Referral info badge */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Nomination Ref</span>
            <span className="text-xs font-bold text-emerald-600 font-mono mt-1">KARAN74</span>
          </div>
          <div className="h-6 w-px bg-slate-200 hidden lg:block" />
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Track: Waste Collection
          </div>
        </div>
      </header>

      {/* Main View Display Port */}
      <main className="flex-1">
        {activeView === "landing" && (
          <LandingPage
            onStartDemo={() => setActiveView("agent")}
            onViewDashboard={() => setActiveView("dashboard")}
          />
        )}

        {activeView === "agent" && (
          <AgentConsole
            messages={messages}
            steps={steps}
            simState={simState}
            onSendMessage={handleSendMessage}
            onClearChat={handleClearChat}
            loading={loading}
            fallbackWarning={fallbackWarning}
          />
        )}

        {activeView === "dashboard" && (
          <PilotDashboard
            stats={pilotStats}
            bookings={bookings}
            collectors={collectors}
            onRefresh={() => fetchMetrics(true)}
            loading={refreshing}
          />
        )}
      </main>

      {/* Footer Details */}
      <footer className="bg-slate-900 border-t border-slate-800 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="font-display font-bold text-sm tracking-wide">ScrapKart AI Agent System</p>
            <p className="text-xs text-slate-400">Google AI Agent Builder Series 2026 Submission. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 uppercase tracking-widest justify-center">
            <span>Submission Deadline: Aug 5, 2026</span>
            <span>•</span>
            <span>Ref: KARAN74</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
