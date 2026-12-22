import type { TrainDeparture } from '../types/commute';

export interface Fl4Slot {
  dep: string;
  arr: string;
  trainNumber: string;
  destination: string;
  durationMinutes: number;
}

const HOURS_FRASCATI_OUT = [
  '06:51', '07:51', '08:51', '09:51', '10:51', '11:51', '12:51', '13:51',
  '14:51', '15:51', '16:51', '17:51', '18:51', '19:51', '20:51', '21:51',
];

const HOURS_FRASCATI_IN = [
  '06:36', '07:36', '08:36', '09:36', '10:36', '11:36', '12:36', '13:36',
  '14:36', '15:36', '16:36', '17:36', '18:36', '19:36', '20:36', '21:36', '22:36',
];

const HOURS_ALBANO_IN = [
  '06:05', '07:05', '08:05', '09:05', '10:05', '11:05', '12:05', '13:05',
  '14:05', '15:05', '16:05', '17:05', '18:05', '19:05', '20:05', '21:05',
];

const HOURS_MARINO_IN = [
  '06:12', '07:12', '08:12', '09:12', '10:12', '11:12', '12:12', '13:12',
  '14:12', '15:12', '16:12', '17:12', '18:12', '19:12', '20:12', '21:12',
];

function addMin(hhmm: string, mins: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const tot = (h * 60 + m + mins) % (24 * 60);
  return `${String(Math.floor(tot / 60)).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
}

function toDepartures(
  times: string[],
  duration: number,
  dest: string,
  prefix: string
): TrainDeparture[] {
  return times.map((dep, idx) => ({
    id: `fl4-static-${prefix}-${idx}`,
    trainNumber: 'FL4',
    category: 'REG',
    lineBadge: 'FL4',
    destination: dest,
    departureTime: dep,
    departureTimestamp: 0,
    estimatedArrivalTime: addMin(dep, duration),
    durationMinutes: duration,
    delayMinutes: 0,
    platform: null,
    isProgrammedPlatform: true,
    arrivalPlatform: null,
    isProgrammedArrivalPlatform: true,
    status: 'not-departed',
    statusLabel: 'Orario programmato FL4',
    tripStatus: 'not-departed',
    tripStatusLabel: 'Programmato',
    currentStation: null,
    lastDetectionTime: null,
    stops: [],
    isLive: false,
  }));
}

export const STATIC_FL4_CIAMPINO_FRASCATI = toDepartures(
  HOURS_FRASCATI_OUT,
  15,
  'FRASCATI',
  'cf'
);
export const STATIC_FL4_FRASCATI_CIAMPINO = toDepartures(
  HOURS_FRASCATI_IN,
  15,
  'ROMA TERMINI',
  'fc'
);
export const STATIC_FL4_ALBANO_CIAMPINO = toDepartures(
  HOURS_ALBANO_IN,
  27,
  'ROMA TERMINI',
  'ac'
);
export const STATIC_FL4_MARINO_CIAMPINO = toDepartures(
  HOURS_MARINO_IN,
  20,
  'ROMA TERMINI',
  'mc'
);
