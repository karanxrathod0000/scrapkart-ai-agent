import React, { useState, useEffect } from "react";
import { 
  Leaf, 
  TrendingUp, 
  Users, 
  MapPin, 
  Clock, 
  IndianRupee, 
  RefreshCcw, 
  ChevronRight, 
  Search, 
  Filter, 
  Navigation,
  CheckCircle,
  Truck
} from "lucide-react";
import { PilotStats, Booking, Collector } from "../types";

interface PilotDashboardProps {
  stats: PilotStats;
  bookings: Booking[];
  collectors: Collector[];
  onRefresh: () => void;
  loading: boolean;
}

export default function PilotDashboard({ stats, bookings, collectors, onRefresh, loading }: PilotDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"feed" | "map">("map");
  const [mapFilter, setMapFilter] = useState<string>("all");
  const [selectedCollector, setSelectedCollector] = useState<Collector | null>(null);

  // Filtered bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = b.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.userLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.collectorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate percentages for materials breakdown for custom charts
  const materialStats = {
    cardboard: bookings.filter(b => b.materialType === "cardboard").reduce((acc, b) => acc + b.estimatedWeightKg, 0) + 4200,
    plastic: bookings.filter(b => b.materialType === "plastic").reduce((acc, b) => acc + b.estimatedWeightKg, 0) + 2100,
    e_waste: bookings.filter(b => b.materialType === "e_waste").reduce((acc, b) => acc + b.estimatedWeightKg, 0) + 850,
    metal: bookings.filter(b => b.materialType === "metal").reduce((acc, b) => acc + b.estimatedWeightKg, 0) + 3800,
    paper: bookings.filter(b => b.materialType === "paper").reduce((acc, b) => acc + b.estimatedWeightKg, 0) + 1500,
  };

  const totalWeightCombined = Object.values(materialStats).reduce((a, b) => a + b, 0);

  const materialsArray = [
    { name: "Cardboard", value: materialStats.cardboard, color: "bg-amber-500", border: "border-amber-600", text: "text-amber-600" },
    { name: "Plastics (PET/HDPE)", value: materialStats.plastic, color: "bg-emerald-500", border: "border-emerald-600", text: "text-emerald-600" },
    { name: "Metal Scraps", value: materialStats.metal, color: "bg-blue-500", border: "border-blue-600", text: "text-blue-600" },
    { name: "Newspapers & Books", value: materialStats.paper, color: "bg-purple-500", border: "border-purple-600", text: "text-purple-600" },
    { name: "Electronic Waste", value: materialStats.e_waste, color: "bg-rose-500", border: "border-rose-600", text: "text-rose-600" },
  ].sort((a, b) => b.value - a.value);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 font-sans bg-slate-50 min-h-screen">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest font-mono">Nashik Ward 12 Pilot Hub</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">AI Agent Telemetry Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time geospatial dispatch activity, pricing tracking, and pilot environmental impact scorecard.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={onRefresh}
            id="btn-refresh-dashboard"
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all shadow-xs smooth-hover cursor-pointer"
          >
            <RefreshCcw className={`w-4 h-4 text-slate-500 ${loading ? "animate-spin" : ""}`} />
            Refresh Feeds
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Metric 1 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Total Collected</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold font-display text-slate-900">
              {stats.totalScrapCollectedKg.toLocaleString(undefined, { maximumFractionDigits: 1 })} kg
            </p>
            <p className="text-xs text-slate-500 mt-1">♻️ Circular waste loops</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Payouts Distributed</span>
            <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold font-display text-slate-900">
              ₹{stats.totalPayoutsDisbursed.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 mt-1">💰 Transferred to households</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Carbon Offsets</span>
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold font-display text-slate-900">
              {stats.co2OffsetKg.toLocaleString(undefined, { maximumFractionDigits: 1 })} kg
            </p>
            <p className="text-xs text-slate-500 mt-1">🌳 Saved CO₂ equivalent</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Pickups Completed</span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold font-display text-slate-900">
              {stats.totalPickupsCompleted} runs
            </p>
            <p className="text-xs text-slate-500 mt-1">🚛 Closed-loop dispatches</p>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Verified Collectors</span>
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold font-display text-slate-900">
              {stats.activeVerifiedCollectors} active
            </p>
            <p className="text-xs text-slate-500 mt-1">🛵 Ward-level tracking</p>
          </div>
        </div>
      </div>

      {/* Main Panel - Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Visual charts & map */}
        <div className="lg:col-span-8 space-y-6">
          {/* Map & List tab selector */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4 flex items-center justify-between flex-wrap gap-3">
              <div className="flex gap-2 bg-slate-200/60 p-1 rounded-xl">
                <button
                  onClick={() => setActiveTab("map")}
                  id="tab-map"
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "map" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Live Dispatch Map
                </button>
                <button
                  onClick={() => setActiveTab("feed")}
                  id="tab-feed"
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "feed" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Active Bookings Feed ({filteredBookings.length})
                </button>
              </div>

              {activeTab === "map" && (
                <div className="flex gap-1.5 items-center flex-wrap">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1">Show:</span>
                  {["all", "paper", "plastic", "e_waste", "metal"].map((category) => (
                    <button
                      key={category}
                      onClick={() => setMapFilter(category)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase border transition-all cursor-pointer ${
                        mapFilter === category
                          ? "bg-emerald-600 text-white border-emerald-700 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {category === "all" ? "All Specialties" : category.replace("_", " ")}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Map tab */}
            {activeTab === "map" && (
              <div className="relative bg-slate-100 h-[450px] overflow-hidden flex flex-col md:flex-row border-b border-slate-100">
                {/* SVG Map of Nashik City */}
                <div className="flex-1 relative bg-slate-900/95 flex items-center justify-center p-4">
                  <div className="absolute inset-0 opacity-15 pointer-events-none">
                    {/* Simulated street grids */}
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="100" x2="1000" y2="100" stroke="white" strokeWidth="2" />
                      <line x1="0" y1="250" x2="1000" y2="250" stroke="white" strokeWidth="2" />
                      <line x1="0" y1="380" x2="1000" y2="380" stroke="white" strokeWidth="2" />
                      <line x1="150" y1="0" x2="150" y2="1000" stroke="white" strokeWidth="2" />
                      <line x1="400" y1="0" x2="400" y2="1000" stroke="white" strokeWidth="2" />
                      <line x1="680" y1="0" x2="680" y2="1000" stroke="white" strokeWidth="2" />
                      <circle cx="400" cy="250" r="120" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="5,5" />
                    </svg>
                  </div>

                  {/* Street Labels */}
                  <div className="absolute top-8 left-12 text-[10px] text-slate-500 font-bold tracking-widest uppercase">Gangapur Road Area</div>
                  <div className="absolute top-24 right-16 text-[10px] text-slate-500 font-bold tracking-widest uppercase">Panchavati</div>
                  <div className="absolute bottom-32 left-16 text-[10px] text-slate-500 font-bold tracking-widest uppercase">College Road</div>
                  <div className="absolute bottom-16 right-24 text-[10px] text-slate-500 font-bold tracking-widest uppercase">Nashik Road Terminal</div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12px] text-slate-400 font-display font-semibold border border-slate-700 bg-slate-800/80 px-2.5 py-1 rounded-md shadow-lg">Nashik City Center</div>

                  {/* Pulsing Pickup Locations */}
                  {bookings.map((booking, idx) => {
                    const matchedCol = collectors.find(c => c.name === booking.collectorName);
                    return (
                      <div 
                        key={booking.id} 
                        className="absolute cursor-pointer transition-transform duration-200 hover:scale-110"
                        style={{
                          // Map real coordinates (around 20.0, 73.78) to SVG pixels
                          left: `${((booking.lng - 73.76) / 0.04) * 80 + 10}%`,
                          top: `${((20.02 - booking.lat) / 0.04) * 80 + 10}%`
                        }}
                      >
                        <div className="relative flex items-center justify-center">
                          <div className="absolute w-6 h-6 rounded-full bg-emerald-400 opacity-75 animate-ping" />
                          <div className="w-3.5 h-3.5 bg-emerald-500 border border-white rounded-full flex items-center justify-center shadow-md">
                            <MapPin className="w-2.5 h-2.5 text-white" />
                          </div>
                          
                          {/* Map Tooltip */}
                          <div className="absolute bottom-5 bg-slate-950/95 text-white text-[10px] px-2 py-1 rounded-md border border-slate-700 whitespace-nowrap shadow-lg flex flex-col pointer-events-none">
                            <span className="font-bold">{booking.id} ({booking.materialType.toUpperCase()})</span>
                            <span className="text-slate-400">Assigned: {booking.collectorName}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Active Collector Pins on Map */}
                  {collectors.filter(c => mapFilter === "all" || c.specialty.includes(mapFilter)).map((collector) => (
                    <div 
                      key={collector.id} 
                      onClick={() => setSelectedCollector(collector)}
                      className={`absolute cursor-pointer transition-all duration-300 hover:scale-110 ${selectedCollector?.id === collector.id ? "z-20" : "z-10"}`}
                      style={{
                        left: `${((collector.lng - 73.76) / 0.04) * 80 + 10}%`,
                        top: `${((20.02 - collector.lat) / 0.04) * 80 + 10}%`
                      }}
                    >
                      <div className={`relative p-1.5 rounded-lg flex items-center gap-1.5 shadow-lg border border-amber-500/80 transition-all ${
                        selectedCollector?.id === collector.id ? "bg-amber-500 text-slate-950 scale-105 font-bold" : "bg-slate-950 text-amber-400"
                      }`}>
                        <Truck className="w-3.5 h-3.5" />
                        <span className="text-[10px] hidden sm:inline">{collector.name.split(" ")[0]}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map Sidebar: Active Collector details */}
                <div className="w-full md:w-64 bg-white border-t md:border-t-0 md:border-l border-slate-200 p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4">Collector Telemetry</h3>
                    {selectedCollector ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <img src={selectedCollector.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{selectedCollector.name}</p>
                            <p className="text-xs text-slate-500">{selectedCollector.vehicleType}</p>
                          </div>
                        </div>

                        <div className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                          <div className="flex justify-between">
                            <span>Rating:</span>
                            <span className="font-bold text-slate-900">⭐ {selectedCollector.rating} / 5.0</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Mobile:</span>
                            <span className="font-bold text-slate-900">{selectedCollector.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Status:</span>
                            <span className="font-bold text-emerald-600">● Available (EV Loader)</span>
                          </div>
                          <div className="flex flex-col gap-1 pt-1">
                            <span>Specialties:</span>
                            <div className="flex gap-1 flex-wrap">
                              {selectedCollector.specialty.map(s => (
                                <span key={s} className="bg-slate-100 text-[10px] px-1.5 py-0.5 rounded text-slate-600 uppercase font-bold">{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 text-slate-400 space-y-2">
                        <Navigation className="w-8 h-8 text-slate-300 mx-auto animate-bounce" />
                        <p className="text-xs">Click any collector pin on the map to view real-time telemetry.</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-[11px] text-slate-500">
                    <p className="font-bold text-slate-700 flex items-center gap-1 mb-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" /> Live Geo Update
                    </p>
                    Nashik fleet coordinates updating every 5 seconds.
                  </div>
                </div>
              </div>
            )}

            {/* Bookings Feed tab */}
            {activeTab === "feed" && (
              <div className="p-4 space-y-4">
                {/* Filters Row */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search Booking ID, address, or driver..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs font-semibold focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 smooth-hover"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <Filter className="w-4 h-4 text-slate-400" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-slate-600 focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="all">All Booking States</option>
                      <option value="assigned">Assigned / Dispatched</option>
                      <option value="pending">Pending Review</option>
                      <option value="completed">Completed Recycle</option>
                    </select>
                  </div>
                </div>

                {/* Table list */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono font-bold uppercase tracking-wider">
                        <th className="p-4">Booking ID</th>
                        <th className="p-4">Location</th>
                        <th className="p-4">Material Details</th>
                        <th className="p-4">Quoted Payout</th>
                        <th className="p-4">Assigned Driver</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Age</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredBookings.length > 0 ? (
                        filteredBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-slate-50/60 smooth-hover">
                            <td className="p-4 font-mono font-bold text-slate-900">{b.id}</td>
                            <td className="p-4 text-slate-600 font-medium">{b.userLocation}</td>
                            <td className="p-4 text-slate-800">
                              <span className="capitalize font-bold text-slate-900">{b.materialType.replace("_", " ")}</span>
                              <span className="text-slate-400 block mt-0.5">{b.estimatedWeightKg} kg estimated</span>
                            </td>
                            <td className="p-4 font-bold text-emerald-600">₹{b.quotedPrice}</td>
                            <td className="p-4">
                              <div className="font-semibold text-slate-800">{b.collectorName}</div>
                              {b.etaMinutes > 0 && (
                                <span className="text-[10px] text-amber-600 font-semibold bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded-sm inline-block mt-0.5">ETA: {b.etaMinutes} mins</span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
                                b.status === "completed" 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                  : "bg-blue-50 text-blue-700 border-blue-100"
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${b.status === "completed" ? "bg-emerald-600" : "bg-blue-600"}`} />
                                {b.status}
                              </span>
                            </td>
                            <td className="p-4 text-right text-slate-400 font-medium">
                              {new Date(b.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="p-12 text-center text-slate-400 space-y-2">
                            <Clock className="w-10 h-10 text-slate-300 mx-auto" />
                            <p className="text-sm font-semibold">No active bookings match filters.</p>
                            <p className="text-xs">Use the Conversational Agent tab to book a new dispatch!</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Custom analytics & charts */}
        <div className="lg:col-span-4 space-y-6">
          {/* Material Breakdown custom bar chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono border-b border-slate-100 pb-3 mb-4">Material Volume Breakdown</h3>
            <div className="space-y-4">
              {materialsArray.map((mat) => {
                const percentage = totalWeightCombined > 0 ? (mat.value / totalWeightCombined) * 100 : 0;
                return (
                  <div key={mat.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">{mat.name}</span>
                      <span className="text-slate-900">{mat.value.toLocaleString(undefined, { maximumFractionDigits: 0 })} kg ({percentage.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className={`h-full ${mat.color} rounded-full`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
              <span>Grand Total Pilot Recycled:</span>
              <span className="font-bold text-slate-800 font-mono text-sm">{(totalWeightCombined / 1000).toFixed(2)} Metric Tons</span>
            </div>
          </div>

          {/* Environmental Impact Indicator */}
          <div className="bg-linear-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 shadow-md border border-slate-800 relative overflow-hidden">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 opacity-10">
              <Leaf className="w-48 h-48 text-emerald-400" />
            </div>

            <div className="relative space-y-4 z-10">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] rounded-full uppercase tracking-wider font-mono font-bold">
                Impact Scorecard
              </div>

              <h3 className="text-lg font-display font-bold">CO₂ Footprint Avoided</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                By routing scrap to certified, modern recyclers and using EV cargo auto fleets, the Nashik pilot hub calculates precise cumulative carbon reduction relative to standard landfills.
              </p>

              <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/50 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400 font-semibold">Nashik Carbon Savings:</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{stats.co2OffsetKg.toLocaleString()} kg CO₂</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: "72%" }} />
                </div>
                <p className="text-[10px] text-slate-500 text-right">Target 5,000 kg for Ward 12 Phase 1</p>
              </div>

              <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Equivalent to **{Math.round(stats.co2OffsetKg / 21)}** fully grown trees absorbing CO₂ for a year.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
