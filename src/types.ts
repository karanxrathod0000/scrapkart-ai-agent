export interface Collector {
  id: string;
  name: string;
  phone: string;
  rating: number;
  vehicleType: string;
  lat: number;
  lng: number;
  specialty: string[];
  avatar: string;
}

export interface Booking {
  id: string;
  userLocation: string;
  lat: number;
  lng: number;
  materialType: string;
  estimatedWeightKg: number;
  quotedPrice: number;
  collectorName: string;
  collectorId: string;
  status: "pending" | "assigned" | "arrived" | "completed";
  timestamp: string;
  etaMinutes: number;
}

export interface PilotStats {
  totalScrapCollectedKg: number;
  totalPayoutsDisbursed: number;
  totalPickupsCompleted: number;
  activeVerifiedCollectors: number;
  co2OffsetKg: number;
}

export interface Message {
  id: string;
  sender: "user" | "agent";
  content: string;
  timestamp: string;
  image?: string; // base64 representation of scrap image
}

export interface AgentStep {
  agent: string;
  action: string;
  input?: any;
  output?: any;
  status: "running" | "completed" | "failed";
}

export interface SimulationState {
  quotedPrice?: number;
  material?: string;
  weight?: number;
  activeCollector?: any;
  dispatchConfirmed?: any;
  metrics?: PilotStats;
}
