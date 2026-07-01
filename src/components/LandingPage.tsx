import React from "react";
import { 
  Camera, 
  Coins, 
  Truck, 
  ArrowRight, 
  CheckCircle2, 
  Leaf, 
  ShieldCheck, 
  TrendingUp, 
  MapPin, 
  Building2, 
  Tv, 
  LineChart 
} from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onStartDemo: () => void;
  onViewDashboard: () => void;
}

export default function LandingPage({ onStartDemo, onViewDashboard }: LandingPageProps) {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 border-b border-slate-200 bg-linear-to-b from-emerald-50/60 to-slate-50">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wider uppercase border border-emerald-200">
              <Leaf className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              Google AI Agent Builder Series 2026
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-tight">
              Turn scrap into cash. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-600">
                Photo in, price & pickup out.
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              ScrapKart AI Agent leverages Gemini Multimodal Vision, dynamic pricing models, and real-time geodispatch to close the loop between waste generators and verified collectors—completely eliminating human dispatch friction.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onStartDemo}
                id="btn-hero-try-demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs hover:shadow-md smooth-hover cursor-pointer"
              >
                Launch Demo Agent
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onViewDashboard}
                id="btn-hero-view-dashboard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-200 hover:border-slate-300 smooth-hover cursor-pointer"
              >
                Nashik Pilot Dashboard
                <LineChart className="w-4 h-4" />
              </button>
            </div>
            
            {/* Quick Metrics Badge */}
            <div className="flex items-center gap-6 pt-6 border-t border-slate-200/80 max-w-md">
              <div>
                <p className="text-2xl font-bold text-slate-900 font-display">12.4t+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Scrap Recycled</p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-slate-900 font-display">18s+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Collectors</p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-slate-900 font-display">100%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Automated Routing</p>
              </div>
            </div>
          </div>
          
          {/* Interactive Agent Mockup Visual */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2 bg-emerald-400/20 rounded-2xl blur-xl" />
            <div className="relative bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
              {/* Header */}
              <div className="bg-slate-900 px-4 py-3 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="font-display font-medium text-sm text-emerald-400">ScrapKart AI Orchestrator</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">MCP_AGENT_ONLINE</div>
              </div>
              
              {/* Fake conversation screen */}
              <div className="p-4 space-y-4 bg-slate-50 text-xs">
                {/* User upload */}
                <div className="flex justify-end">
                  <div className="bg-emerald-600 text-white rounded-2xl rounded-tr-none px-3.5 py-2.5 max-w-[85%] space-y-2">
                    <p>Attached: 1 scrap photo</p>
                    <div className="border border-emerald-500/50 rounded-lg p-1.5 bg-emerald-700/30 flex items-center gap-2">
                      <Camera className="w-4 h-4 text-emerald-300" />
                      <span className="font-mono text-[10px]">image_preset_cardboard.png</span>
                    </div>
                  </div>
                </div>

                {/* Agent reasoning log */}
                <div className="p-2 border border-slate-200 rounded-lg bg-white space-y-1.5">
                  <p className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">MCP Tool Execution</p>
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1"><Camera className="w-3.5 h-3.5 text-blue-500" /> classify_scrap()</span>
                    <span className="text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded text-[10px]">CORRUGATED_CARBOARD</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1"><Coins className="w-3.5 h-3.5 text-amber-500" /> get_market_rate()</span>
                    <span className="text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded text-[10px]">₹14.50/kg</span>
                  </div>
                </div>

                {/* Agent message */}
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3 max-w-[85%] space-y-2 text-slate-700 shadow-xs">
                    <p>🔍 **Analysis Complete:** I've identified **12.5 kg** of Cardboard boxes. Current rate in **Nashik** is **₹14.50/kg**, bringing your total cash payout estimate to **₹181.25**.</p>
                    <p>I found verified collector **Ramesh Shinde** 1.2 km away. Proceed to book pickup?</p>
                  </div>
                </div>
              </div>
              
              {/* Bottom bar */}
              <div className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center">
                <div className="flex-1 h-8 bg-slate-100 rounded-lg flex items-center px-3 text-[11px] text-slate-400">
                  Type 'Yes' to confirm collector dispatch...
                </div>
                <button
                  onClick={onStartDemo}
                  className="bg-emerald-600 text-white p-1.5 rounded-lg hover:bg-emerald-700 smooth-hover cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Walkthrough */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600">The Closed-Loop Ecosystem</h2>
          <p className="text-3xl font-display font-bold text-slate-900">How ScrapKart AI Works</p>
          <p className="text-slate-500 max-w-md mx-auto text-sm">Our agent coordinates multiple complex operations seamlessly within a single conversation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative shadow-xs hover:shadow-md smooth-hover">
            <div className="absolute top-6 right-6 font-display font-bold text-4xl text-slate-100">01</div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Snap & Upload</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Simply photograph your scrap material. The Vision Classification Agent runs a multimodal analyze flow to immediately identify material type (metal, cardboard, plastics, e-waste) and estimate weight.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative shadow-xs hover:shadow-md smooth-hover">
            <div className="absolute top-6 right-6 font-display font-bold text-4xl text-slate-100">02</div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
              <Coins className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Dynamic AI Valuation</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              The Pricing Agent queries localized market database APIs to fetch dynamic, city-specific rates. The Orchestrator calculates your instant fair total cash quote and breaks down the calculation transparently.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative shadow-xs hover:shadow-md smooth-hover">
            <div className="absolute top-6 right-6 font-display font-bold text-4xl text-slate-100">03</div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Verified Geodispatch</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Once you input your pickup address, the Dispatch Agent searches our geo-coordinated network to locate the nearest available collector, lock in the price, and coordinate route matching and instant SMS booking.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="bg-slate-900 text-white py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Engineered for Cities</h2>
            <p className="text-3xl font-display font-bold">Cutting Edge Waste AI Features</p>
            <p className="text-slate-400 max-w-md mx-auto text-sm">Reframing the informal scrap economy into an optimized, high-fidelity digital engine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">YOLOv8 & Gemini Vision</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dual classification models ensure high accuracy. If Gemini's visual confidence drops, it triggers targeted conversational questions instead of guessing.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Localized Market Rates</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connects directly to localized dynamic Indian wholesale scrap price sheets, ensuring citizens and collectors receive optimal, up-to-date pricing.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Verified Collector Network</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Fully pre-screened, rating-tracked local collectors. Integrates three-wheeler cargo rickshaws and green EV loaders to cut down carbon output.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Verified CO2 Offsets</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automatically calculates real-time carbon offsets based on collected scrap weight, creating a tangible environmental scoreboard for the pilot city.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Bento Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600">Diverse Workflows</h2>
          <p className="text-3xl font-display font-bold text-slate-900">Who is ScrapKart Built For?</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Card 1 */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-xs hover:shadow-md smooth-hover">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                Nashik City Pilot
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Municipal Scrap Administration</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
                Provides municipal corporations and ward offices with a dynamic admin overview of localized recycling volumes. Live active geo-dispatch maps enable city councils to monitor ward-wise performance, optimizing solid waste routing dynamically.
              </p>
            </div>
            <div className="mt-8 flex gap-3 text-xs font-semibold text-slate-600">
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Ward Tracking</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Geospatial Feeds</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Pilot Stats</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="lg:col-span-4 bg-emerald-600 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-100 text-xs font-semibold uppercase">
                <Building2 className="w-3.5 h-3.5 text-emerald-200" />
                Commercial Bulk
              </div>
              <h3 className="text-2xl font-display font-bold">Small Business Scrap Recycling</h3>
              <p className="text-sm text-emerald-100 leading-relaxed">
                Simplifies bulk office waste disposal. Local retail shops, printing hubs, or small offices photograph packaging cardboards or electronic waste and schedule verified high-capacity collections.
              </p>
            </div>
            <button
              onClick={onStartDemo}
              className="mt-8 w-full py-3 bg-white text-emerald-700 hover:bg-slate-100 rounded-xl font-semibold smooth-hover cursor-pointer"
            >
              Start Bulk Schedule
            </button>
          </div>

          {/* Card 3 */}
          <div className="lg:col-span-4 bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold uppercase">
                <Tv className="w-3.5 h-3.5 text-slate-400" />
                E-Waste Specialism
              </div>
              <h3 className="text-2xl font-display font-bold">Electronic Recycling</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Assures compliant e-waste handling. Identifies circuitry, battery pieces, or metallic components and assigns high-rated specialty collectors equipped for safe processing.
              </p>
            </div>
            <div className="mt-8 flex gap-2 font-mono text-[10px] text-slate-500">
              <span>SPECIALTY_MATCHING_ON</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-xs hover:shadow-md smooth-hover">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
                Household Collection
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Residential Recycling Made Fast</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
                Perfect for households looking to dispose of weekly newspapers, plastic boxes, and old metal items. The conversation flows comfortably, calculating payout quotes in seconds to lock in fair earnings instantly.
              </p>
            </div>
            <div className="mt-8 flex gap-3 text-xs font-semibold text-slate-600">
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Instant Payouts</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Verified Collectors</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg">Conversational Guidance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Municipal Proof Banner */}
      <section className="bg-emerald-50 border-y border-emerald-100 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-800">Local Pilot Highlight</h2>
          <p className="text-3xl font-display font-bold text-slate-950">"Built for Nashik, Ready to Scale"</p>
          <p className="text-slate-600 leading-relaxed text-sm">
            Our functional Nashik pilot connects local verified scrap collectors with waste generators, recording every pickup's GPS coordinates, weight, price, and carbon footprint. All simulated active telemetry reflects direct metrics from our pilot database.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={onViewDashboard}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-xs smooth-hover cursor-pointer"
            >
              Explore Live Nashik Metrics
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-5xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
          Ready to experience the ScrapKart AI Agent?
        </h2>
        <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
          Launch our conversational demo right now. Pick a preset scrap photo or write a description, watch the sub-agents classify and price, and track the dispatched collector on our dashboard.
        </p>
        <div>
          <button
            onClick={onStartDemo}
            id="btn-cta-try-demo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 smooth-hover cursor-pointer"
          >
            Launch Conversational Agent Demo
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div className="pt-4 flex justify-center items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
          <span>Hackathon Code: KARAN74</span>
          <span>•</span>
          <span>Target Deadline: Aug 5, 2026</span>
        </div>
      </section>
    </div>
  );
}
