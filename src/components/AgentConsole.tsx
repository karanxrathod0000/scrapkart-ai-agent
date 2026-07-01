import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Camera, 
  Trash2, 
  Terminal, 
  Compass, 
  User, 
  Clock, 
  IndianRupee, 
  FileText, 
  Check, 
  Loader2, 
  MapPin, 
  ArrowRight,
  Sparkles,
  PhoneCall,
  AlertTriangle,
  Info
} from "lucide-react";
import { Message, AgentStep, SimulationState } from "../types";
import { scrapPresets, ScrapPreset } from "../presets";

interface AgentConsoleProps {
  messages: Message[];
  steps: AgentStep[];
  simState: SimulationState;
  onSendMessage: (text: string, base64Image?: string) => void;
  onClearChat: () => void;
  loading: boolean;
  fallbackWarning: string | null;
}

export default function AgentConsole({ 
  messages, 
  steps, 
  simState, 
  onSendMessage, 
  onClearChat, 
  loading,
  fallbackWarning
}: AgentConsoleProps) {
  const [inputText, setInputText] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<"logs" | "tracker">("logs");
  const [transitStep, setTransitStep] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Simulate transit progress when collector is assigned
  useEffect(() => {
    if (simState.activeCollector || simState.dispatchConfirmed) {
      setRightPanelTab("tracker");
      setTransitStep(0);
      const timer1 = setTimeout(() => setTransitStep(1), 5000); // En route
      const timer2 = setTimeout(() => setTransitStep(2), 12000); // Arriving
      const timer3 = setTimeout(() => setTransitStep(3), 25000); // Completed/At location
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    } else {
      setRightPanelTab("logs");
    }
  }, [simState.activeCollector, simState.dispatchConfirmed]);

  // Handle send message
  const handleSend = () => {
    if (!inputText.trim() && !selectedImage) return;
    onSendMessage(inputText, selectedImage || undefined);
    setInputText("");
    setSelectedImage(null);
    setImageName(null);
  };

  // Preset button shortcut click
  const handlePresetClick = (preset: ScrapPreset) => {
    onSendMessage(`Classify this ${preset.name} scrap photo, fetch the market rate, and provide a cash payout quote.`, preset.base64);
  };

  // Image upload handling
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid scrap image photograph.");
      return;
    }
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
    setImageName(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      
      {/* LEFT: Chat Console Area */}
      <div className="lg:col-span-7 flex flex-col h-[650px] bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs relative">
        
        {/* Chat Console Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div>
              <h2 className="font-display font-bold text-sm tracking-wide">ScrapKart AI Orchestrator</h2>
              <p className="text-[10px] text-slate-400 font-medium">Orchestrated Multi-Agent System v1.1</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClearChat}
              id="btn-clear-chat"
              title="Clear Conversation"
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg smooth-hover cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="text-[9px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-md font-mono">
              MCP_STUB_READY
            </div>
          </div>
        </div>

        {/* Local warning indicator for key */}
        {fallbackWarning && (
          <div className="bg-amber-50 border-b border-amber-100 text-amber-800 px-4 py-2 text-[11px] font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{fallbackWarning}</span>
          </div>
        )}

        {/* Chat Screen Messages Container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50 custom-scrollbar">
          {messages.map((msg) => {
            const isAgent = msg.sender === "agent";
            return (
              <div
                key={msg.id}
                className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[85%] space-y-1.5`}>
                  {/* Visual indication of upload for user */}
                  {!isAgent && msg.image && (
                    <div className="flex justify-end">
                      <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs bg-white p-1.5 max-w-[200px]">
                        <img 
                          src={msg.image} 
                          alt="Scrap item uploaded" 
                          className="rounded-xl w-full h-28 object-cover object-center" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-[10px] text-slate-500 font-mono mt-1 text-center font-bold">uploaded_scrap.png</div>
                      </div>
                    </div>
                  )}

                  {/* Message Bubble text content */}
                  <div
                    className={`rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs ${
                      isAgent
                        ? "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                        : "bg-emerald-600 text-white rounded-tr-none"
                    }`}
                  >
                    {/* Render message formatting dynamically */}
                    <div className="whitespace-pre-wrap space-y-1">
                      {msg.content.split("\n").map((line, i) => {
                        if (line.startsWith("✅") || line.startsWith("🔍") || line.startsWith("📍")) {
                          return <p key={i} className="font-bold text-[13px] border-b border-slate-100 pb-1.5 mb-1.5">{line}</p>;
                        }
                        if (line.startsWith("*   ")) {
                          return (
                            <div key={i} className="flex gap-2 pl-2 py-0.5">
                              <span className="text-emerald-500 font-bold">•</span>
                              <p className="flex-1">{line.replace("*   ", "")}</p>
                            </div>
                          );
                        }
                        return <p key={i}>{line}</p>;
                      })}
                    </div>
                  </div>

                  <span className={`text-[10px] text-slate-400 block ${!isAgent && "text-right"}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing Loading Indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-slate-500 shadow-xs flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
                <span>Running multi-agent loop, matching tools...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* QUICK SHORTCUT PRESETS TRAY */}
        <div className="bg-white border-t border-slate-100 p-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Presets: Instant Scrap Photograph Simulation
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {scrapPresets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handlePresetClick(preset)}
                disabled={loading}
                className="flex items-center gap-2 text-left p-1.5 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 smooth-hover group disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                <img 
                  src={preset.imageUrl} 
                  alt="" 
                  className="w-10 h-10 object-cover rounded-lg group-hover:scale-105 transition-transform" 
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-800 truncate leading-tight">{preset.name}</p>
                  <p className="text-[9px] text-emerald-600 font-semibold">{preset.rateLabel}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Upload & Input bar */}
        <div 
          className={`p-4 bg-white border-t border-slate-200 ${
            isDragging ? "bg-emerald-50/50 border-dashed border-emerald-500" : ""
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* Chosen custom image preview panel */}
          {selectedImage && (
            <div className="mb-3 p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-lg overflow-hidden border border-slate-300">
                  <img src={selectedImage} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">{imageName || "custom_image.jpg"}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Ready to upload & classify</p>
                </div>
              </div>
              <button
                onClick={removeSelectedImage}
                className="p-1.5 hover:bg-slate-200 text-slate-400 hover:text-rose-600 rounded-lg smooth-hover cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex gap-2">
            {/* Custom file trigger button */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              title="Upload scrap photo"
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl border border-slate-200 hover:border-slate-300 smooth-hover disabled:opacity-50 cursor-pointer"
            >
              <Camera className="w-5 h-5" />
            </button>

            {/* Standard input text bar */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
              id="input-chat-query"
              placeholder={selectedImage ? "Describe this photo or hit send to analyze..." : "Type description (e.g. 10kg cardboard, College road) or drag photo here..."}
              className="flex-1 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 smooth-hover"
            />

            <button
              onClick={handleSend}
              id="btn-chat-send"
              disabled={loading || (!inputText.trim() && !selectedImage)}
              className="px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center justify-center smooth-hover disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: Agent Reasoning & Telemetry Log Companion panel */}
      <div className="lg:col-span-5 flex flex-col h-[650px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        
        {/* Telemetry Tabs */}
        <div className="border-b border-slate-800 bg-slate-950 px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setRightPanelTab("logs")}
              id="tab-telemetry-logs"
              className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider font-mono border transition-all cursor-pointer ${
                rightPanelTab === "logs"
                  ? "bg-slate-800 text-emerald-400 border-slate-700"
                  : "text-slate-400 border-transparent hover:text-slate-200"
              }`}
            >
              <Terminal className="w-3.5 h-3.5 inline mr-1.5" />
              Agent Telemetry Logs
            </button>
            <button
              onClick={() => setRightPanelTab("tracker")}
              id="tab-telemetry-tracker"
              className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider font-mono border transition-all cursor-pointer ${
                rightPanelTab === "tracker"
                  ? "bg-slate-800 text-amber-400 border-slate-700"
                  : "text-slate-400 border-transparent hover:text-slate-200"
              }`}
            >
              <Compass className="w-3.5 h-3.5 inline mr-1.5" />
              Active Dispatch Tracker
            </button>
          </div>
          <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">WARD_12_SECURE</span>
        </div>

        {/* Logs content tab */}
        {rightPanelTab === "logs" && (
          <div className="flex-1 p-5 overflow-y-auto space-y-6 bg-slate-950/80 custom-scrollbar font-mono text-xs">
            {steps.length > 0 ? (
              steps.map((step, idx) => (
                <div key={idx} className="space-y-2 border-l-2 border-emerald-500/50 pl-4 relative">
                  {/* Indicator circle */}
                  <div className="absolute w-2.5 h-2.5 rounded-full bg-emerald-500 -left-[6px] top-1.5 shadow-emerald-500 shadow-md animate-pulse" />
                  
                  {/* Step metadata */}
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">{step.agent}</span>
                    <span className="text-[10px] text-slate-500">{step.status === "completed" ? "✓ SUCCESS" : "● RUNNING"}</span>
                  </div>

                  <p className="text-slate-200 text-[11px] font-bold font-sans">Action: <span className="text-amber-400 font-mono text-xs">{step.action}</span></p>

                  {/* Input Arguments payload section */}
                  {step.input && (
                    <div className="bg-slate-900 border border-slate-800/80 rounded-lg p-2.5 space-y-1">
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Tool Input JSON</p>
                      <pre className="text-[10px] text-slate-300 overflow-x-auto whitespace-pre-wrap">{JSON.stringify(step.input, null, 2)}</pre>
                    </div>
                  )}

                  {/* Output Result payload section */}
                  {step.output && (
                    <div className="bg-slate-950 border border-slate-900/90 rounded-lg p-2.5 space-y-1">
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Tool Return Output</p>
                      <pre className="text-[10px] text-emerald-400 overflow-x-auto whitespace-pre-wrap">{JSON.stringify(step.output, null, 2)}</pre>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-3 py-24 font-sans">
                <Terminal className="w-12 h-12 text-slate-700 animate-pulse" />
                <div>
                  <p className="text-sm font-bold text-slate-400">Agent Telemetry Terminal Offline</p>
                  <p className="text-xs max-w-xs mx-auto text-slate-500 mt-1">Send a scrap photograph or write a query to witness live sub-agent tool call orchestrations.</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Active Dispatch transit tracker tab */}
        {rightPanelTab === "tracker" && (
          <div className="flex-1 p-5 overflow-y-auto space-y-6 bg-slate-950/80 custom-scrollbar flex flex-col justify-between">
            {simState.activeCollector || simState.dispatchConfirmed ? (
              <div className="space-y-6 font-sans">
                {/* Driver information card */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={simState.activeCollector?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60"} 
                      alt="" 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700" 
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{simState.activeCollector?.name || "Ramesh Shinde"}</p>
                      <p className="text-xs text-slate-400">{simState.activeCollector?.vehicle_type || "Electric Cargo Rickshaw (EV)"}</p>
                      <p className="text-[10px] text-amber-400 font-bold tracking-wide mt-1">⭐ {simState.activeCollector?.rating || 4.8} Rated Collector</p>
                    </div>
                  </div>
                  <a 
                    href={`tel:${simState.activeCollector?.phone}`}
                    className="p-2.5 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 hover:text-white smooth-hover"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>

                {/* Animated Transit step indicators */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Transit Progress Feed</p>
                  
                  <div className="relative pl-6 space-y-6">
                    {/* Line connection */}
                    <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-800" />

                    {/* Step 1 */}
                    <div className="relative flex gap-3 text-xs">
                      <div className={`absolute -left-6 w-3.5 h-3.5 rounded-full border border-slate-950 ${transitStep >= 0 ? "bg-emerald-500" : "bg-slate-800"}`} />
                      <div>
                        <p className={`font-bold ${transitStep >= 0 ? "text-emerald-400" : "text-slate-400"}`}>Collector Dispatched</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Booking verified. Collector locked in payout details.</p>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex gap-3 text-xs">
                      <div className={`absolute -left-6 w-3.5 h-3.5 rounded-full border border-slate-950 ${transitStep >= 1 ? "bg-emerald-500" : "bg-slate-800"}`} />
                      <div>
                        <p className={`font-bold ${transitStep >= 1 ? "text-emerald-400" : "text-slate-400"}`}>En Route to Pickup</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Navigating via optimized GPS streets to College Road, Nashik.</p>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex gap-3 text-xs">
                      <div className={`absolute -left-6 w-3.5 h-3.5 rounded-full border border-slate-950 ${transitStep >= 2 ? "bg-emerald-500 animate-pulse" : "bg-slate-800"}`} />
                      <div>
                        <p className={`font-bold ${transitStep >= 2 ? "text-emerald-400" : "text-slate-400"}`}>Arriving shortly</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Distance is less than 400 meters. Prepare scrap for weighing.</p>
                      </div>
                    </div>

                    {/* Step 4 */}
                    <div className="relative flex gap-3 text-xs">
                      <div className={`absolute -left-6 w-3.5 h-3.5 rounded-full border border-slate-950 ${transitStep >= 3 ? "bg-emerald-500" : "bg-slate-800"}`} />
                      <div>
                        <p className={`font-bold ${transitStep >= 3 ? "text-emerald-400" : "text-slate-400"}`}>Loaded & Settled</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Scrap weighed and dynamic cash payout transferred.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated live ETA bar */}
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Total Distance:</span>
                    <span className="text-slate-200 font-bold">{simState.activeCollector?.distance_km || "1.2"} km away</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Estimated Transit:</span>
                    <span className="text-amber-400 font-bold">~ {simState.activeCollector?.eta_minutes || "4"} Minutes</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-3 py-24 font-sans">
                <Compass className="w-12 h-12 text-slate-700 animate-pulse" />
                <div>
                  <p className="text-sm font-bold text-slate-400">Live Dispatch Tracker Empty</p>
                  <p className="text-xs max-w-xs mx-auto text-slate-500 mt-1">Once you input an address and match with a local collector, GPS transit progress tracking updates here.</p>
                </div>
              </div>
            )}

            <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 text-[11px] text-slate-400 font-sans">
              <span className="font-bold text-white flex items-center gap-1.5 mb-1">
                <Info className="w-3.5 h-3.5 text-blue-400" /> Closing the Loop
              </span>
              Verify your pickup address on College Road or Gangapur Road in the Chat Console to activate collector dispatch.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
