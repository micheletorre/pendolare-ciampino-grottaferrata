export type StationId = 'ciampino' | 'termini' | 'frascati' | 'marino' | 'albano';

export interface TrainStop {
  stationId: string;
  stationName: string;
  plannedTime: string;
  actualTime: string | null;
  delayMinutes: number;
  platform: string | null;
  isPassed: boolean;
  isSuppressed: boolean;
  isCurrent: boolean;
  stopType: 'P' | 'F' | 'A';
}

export interface TrainDeparture {
  id: string;
  trainNumber: string;
  category: string;
  lineBadge: string;
  destination: string;
  departureTime: string;
  departureTimestamp: number;
  estimatedArrivalTime: string;
  durationMinutes: number;
  delayMinutes: number;
  platform: string | null;
  isProgrammedPlatform: boolean;
  arrivalPlatform: string | null;
  isProgrammedArrivalPlatform: boolean;
  status: 'on-time' | 'delayed' | 'cancelled' | 'not-departed' | 'in-station';
  statusLabel: string;
  tripStatus: 'not-departed' | 'in-transit' | 'arrived' | 'cancelled';
  tripStatusLabel: string;
  currentStation: string | null;
  lastDetectionTime: string | null;
  stops: TrainStop[];
  isLive: boolean;
}

export interface TrainsApiResponse {
  from: StationId;
  to: StationId;
  stationName: string;
  stationCode: string;
  targetName: string;
  updatedAt: string;
  source: 'live' | 'fallback';
  trains: TrainDeparture[];
}

export type CotralCorridorId =
  | 'frascati_grottaferrata'
  | 'grottaferrata_frascati'
  | 'anagnina_grottaferrata'
  | 'grottaferrata_anagnina'
  | 'grottaferrata_marino'
  | 'grottaferrata_albano';

export type BusStatus = 'on-time' | 'delayed' | 'scheduled' | 'unknown';

export interface BusDeparture {
  id: string;
  rideId: string;
  busNumber: string | null;
  origin?: string | null;
  destination: string;
  destinationCode: string | null;
  scheduledTime: string;
  estimatedTime: string | null;
  delayMinutes: number | null;
  arrivalTime: string | null;
  arrivalIsEstimated: boolean;
  departureEpochMs: number;
  status: BusStatus;
  liveStatusText: string;
  crowding: string | null;
  accessible: boolean;
  isLive: boolean;
  isDirectRoute: boolean;
  originPalina: string;
}

export interface BusesResponse {
  source: 'live' | 'cache' | 'fallback';
  corridor: CotralCorridorId;
  originPalina: string;
  cotralUrl: string;
  fetchedAt: string;
  buses: BusDeparture[];
  notice?: string;
}

export interface RideStop {
  name: string;
  palinaCode: string | null;
  scheduledTime: string;
  statusText: string;
  passed: boolean;
}

export interface RideTimelineResponse {
  rideId: string;
  busNumber: string | null;
  routeLabel: string;
  lastPassedStop: RideStop | null;
  nextStop: RideStop | null;
  stops: RideStop[];
}

export interface CommuteLeg {
  mode: 'train' | 'cotral' | 'atac515';
  title: string;
  fromLabel: string;
  toLabel: string;
  depTime: string;
  scheduledDepTime?: string;
  arrTime: string;
  statusLabel: string;
  statusKind: 'ok' | 'warn' | 'danger' | 'sched';
  detail?: string;
  origin?: string;
  rideId?: string;
  isLive?: boolean;
  suppressKey?: string;
}

export interface CommutePlan {
  id: string;
  label: string;
  badge: string;
  recommended?: boolean;
  cancelled?: boolean;
  totalMinutes: number;
  depTime: string;
  scheduledDepTime?: string;
  arrTime: string;
  waitMinutes: number;
  legs: CommuteLeg[];
}
