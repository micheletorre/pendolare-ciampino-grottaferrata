import {
  ATAC_515_ANAGNINA_TO_CIAMPINO,
  ATAC_515_CIAMPINO_TO_ANAGNINA,
  type Atac515Trip,
} from '../data/atac515Schedule';
import {
  COTRAL_SCHEDULES,
  type CotralScheduledTrip,
} from '../data/cotralSchedules';
import {
  STATIC_FL4_ALBANO_CIAMPINO,
  STATIC_FL4_CIAMPINO_FRASCATI,
  STATIC_FL4_FRASCATI_CIAMPINO,
  STATIC_FL4_MARINO_CIAMPINO,
} from '../data/fl4Schedule';
import type {
  BusDeparture,
  BusesResponse,
  CommutePlan,
  CotralCorridorId,
  RideTimelineResponse,
  StationId,
  TrainDeparture,
  TrainsApiResponse,
} from '../types/commute';

export type DayMode = 'feriale' | 'ridotto' | 'sabato' | 'festivo';

export function isSchoolHolidayPeriod(date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
  // Christmas school break 2026-12-23 .. 2027-01-06
  return parts >= '2026-12-23' && parts <= '2027-01-06';
}

export function getTodayDayMode(date = new Date()): DayMode {
  const day = date.getDay();
  if (day === 0) return 'festivo';
  if (day === 6) return 'sabato';
  if (isSchoolHolidayPeriod(date)) return 'ridotto';
  return 'feriale';
}

export function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

export function getTodayRomeKey(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

const SUPPRESSED_STORAGE_KEY = 'pendolare_suppressed_buses_v1';

export function getSuppressedBusKeys(): Set<string> {
  try {
    const raw = localStorage.getItem(SUPPRESSED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as { date?: string; keys?: string[] };
    if (parsed.date !== getTodayRomeKey() || !Array.isArray(parsed.keys)) {
      return new Set();
    }
    return new Set(parsed.keys);
  } catch {
    return new Set();
  }
}

export function makeBusSuppressKey(corridor: CotralCorridorId | 'any', depTime: string): string {
  return `${corridor}:${depTime}`;
}

export function toggleSuppressedBusKey(key: string): Set<string> {
  const current = getSuppressedBusKeys();
  if (current.has(key)) current.delete(key);
  else current.add(key);
  try {
    localStorage.setItem(
      SUPPRESSED_STORAGE_KEY,
      JSON.stringify({ date: getTodayRomeKey(), keys: [...current] })
    );
  } catch {
    // ignore storage errors
  }
  return new Set(current);
}

export function getNowRomeHHMM(): string {
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'Europe/Rome',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function getCotralScheduleForDay(
  corridor: CotralCorridorId,
  dayMode: DayMode
): CotralScheduledTrip[] {
  const list = COTRAL_SCHEDULES[corridor] ?? [];
  return list.filter((t) => t[dayMode]);
}

export function getAtac515ForDay(
  direction: 'ciampino_anagnina' | 'anagnina_ciampino',
  dayMode: DayMode
): Atac515Trip[] {
  const list =
    direction === 'ciampino_anagnina'
      ? ATAC_515_CIAMPINO_TO_ANAGNINA
      : ATAC_515_ANAGNINA_TO_CIAMPINO;
  const key = dayMode === 'ridotto' ? 'feriale' : dayMode;
  return list.filter((t) => t[key]);
}

export async function loadTrains(
  from: StationId,
  to: StationId
): Promise<TrainsApiResponse> {
  const cacheKey = `pendolare_trains_${from}_${to}`;
  try {
    const res = await fetch(
      `/api/trains?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
      { cache: 'no-store' }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = (await res.json()) as TrainsApiResponse;
    try {
      localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      // ignore
    }
    return payload;
  } catch {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        return { ...(JSON.parse(raw) as TrainsApiResponse), source: 'fallback' };
      }
    } catch {
      // ignore
    }
    return {
      from,
      to,
      stationName: from,
      stationCode: '',
      targetName: to,
      updatedAt: new Date().toISOString(),
      source: 'fallback',
      trains: [],
    };
  }
}

export async function loadBuses(corridor: CotralCorridorId): Promise<BusesResponse> {
  const cacheKey = `pendolare_buses_${corridor}`;
  try {
    const res = await fetch(`/api/buses?corridor=${encodeURIComponent(corridor)}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = (await res.json()) as BusesResponse;
    try {
      localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      // ignore
    }
    return payload;
  } catch {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        return { ...(JSON.parse(raw) as BusesResponse), source: 'cache' };
      }
    } catch {
      // ignore
    }
    return {
      source: 'fallback',
      corridor,
      originPalina: '',
      cotralUrl: 'https://cotralspa.it/bus-in-tempo-reale/',
      fetchedAt: new Date().toISOString(),
      buses: [],
      notice: 'Dati live Cotral temporaneamente non disponibili: usati orari ufficiali GTFS.',
    };
  }
}

export async function loadRideTimeline(
  rideId: string,
  isLive: boolean
): Promise<RideTimelineResponse> {
  const res = await fetch(
    `/api/ride?id=${encodeURIComponent(rideId)}&isLive=${isLive ? 'true' : 'false'}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as RideTimelineResponse;
}

interface SimpleLegCandidate {
  dep: string;
  scheduledDep?: string;
  arr: string;
  origin?: string | null;
  dest: string;
  isLive: boolean;
  rideId?: string;
  busNumber?: string | null;
  statusLabel: string;
  statusKind: 'ok' | 'warn' | 'danger' | 'sched';
}

function mergeTrainCandidates(
  liveTrains: TrainDeparture[],
  staticTrains: TrainDeparture[],
  targetHHMM: string,
  isCustomSlot: boolean
): TrainDeparture[] {
  const minMins = timeToMinutes(targetHHMM) - 5;
  const liveFiltered = !isCustomSlot
    ? liveTrains.filter((t) => timeToMinutes(t.departureTime) >= minMins)
    : [];
  const liveTimes = new Set(liveFiltered.map((t) => t.departureTime));
  const staticFiltered = staticTrains.filter(
    (t) => timeToMinutes(t.departureTime) >= minMins && !liveTimes.has(t.departureTime)
  );
  return [...liveFiltered, ...staticFiltered].sort(
    (a, b) => timeToMinutes(a.departureTime) - timeToMinutes(b.departureTime)
  );
}

function mergeCotralCandidates(
  liveBuses: BusDeparture[],
  corridor: CotralCorridorId,
  dayMode: DayMode,
  minDepHHMM: string,
  suppressedKeys: Set<string>,
  isCustomSlot = false
): SimpleLegCandidate[] {
  const minMins = timeToMinutes(minDepHHMM);
  const nowMins = timeToMinutes(getNowRomeHHMM());
  const useLiveWindow =
    liveBuses.length > 0 && !isCustomSlot && Math.abs(minMins - nowMins) <= 15;
  const isSuppressed = (dep: string, sched?: string) =>
    suppressedKeys.has(makeBusSuppressKey(corridor, dep)) ||
    (sched ? suppressedKeys.has(makeBusSuppressKey(corridor, sched)) : false);

  const directLive = !isCustomSlot
    ? liveBuses
        .filter(
          (b) =>
            b.isDirectRoute &&
            b.arrivalTime &&
            !isSuppressed(b.estimatedTime ?? b.scheduledTime, b.scheduledTime)
        )
        .map((b): SimpleLegCandidate => {
          const dep = b.estimatedTime ?? b.scheduledTime;
          return {
            dep,
            scheduledDep: b.scheduledTime !== dep ? b.scheduledTime : undefined,
            arr: b.arrivalTime!,
            origin: b.origin ?? null,
            dest: b.destination,
            isLive: b.isLive,
            rideId: b.rideId,
            busNumber: b.busNumber,
            statusLabel:
              b.status === 'delayed' && b.delayMinutes
                ? `+${b.delayMinutes}m · ${b.liveStatusText}`
                : b.status === 'on-time'
                  ? 'In orario (Live)'
                  : 'Programmato',
            statusKind:
              b.status === 'delayed' ? 'warn' : b.status === 'on-time' ? 'ok' : 'sched',
          };
        })
    : [];

  const liveDeps = new Set<string>();
  if (!isCustomSlot) {
    for (const b of liveBuses) {
      if (b.isDirectRoute) {
        liveDeps.add(b.scheduledTime);
        if (b.estimatedTime) liveDeps.add(b.estimatedTime);
      }
    }
  }
  // If Cotral live board responded in live mode, do not resurrect cancelled buses inside next 105 min
  const gtfsMinMins = useLiveWindow ? minMins + 105 : minMins - 5;
  const gtfs = getCotralScheduleForDay(corridor, dayMode)
    .filter(
      (t) =>
        timeToMinutes(t.dep) >= gtfsMinMins &&
        !liveDeps.has(t.dep) &&
        !isSuppressed(t.dep)
    )
    .map((t): SimpleLegCandidate => ({
      dep: t.dep,
      arr: t.arr,
      origin: t.origin,
      dest: t.dest,
      isLive: false,
      statusLabel: dayMode === 'ridotto' ? 'Orario ridotto GTFS' : 'Orario GTFS',
      statusKind: 'sched',
    }));

  return [...directLive, ...gtfs]
    .filter((c) => timeToMinutes(c.dep) >= minMins - 5)
    .sort((a, b) => timeToMinutes(a.dep) - timeToMinutes(b.dep));
}

export function buildMorningPlans(params: {
  nowHHMM: string;
  isCustomSlot?: boolean;
  dayMode: DayMode;
  trainsCiampinoFrascati: TrainDeparture[];
  cotralFrascatiGrotta: BusDeparture[];
  cotralAnagninaGrotta: BusDeparture[];
  suppressedKeys?: Set<string>;
}): { plans: CommutePlan[]; cancelledTrainAlert: TrainDeparture | null } {
  const {
    nowHHMM,
    isCustomSlot = false,
    dayMode,
    trainsCiampinoFrascati,
    cotralFrascatiGrotta,
    cotralAnagninaGrotta,
    suppressedKeys = new Set<string>(),
  } = params;

  const cancelledTrainAlert = !isCustomSlot
    ? trainsCiampinoFrascati.find((t) => t.status === 'cancelled') ?? null
    : null;

  const trainsCF = mergeTrainCandidates(
    trainsCiampinoFrascati,
    STATIC_FL4_CIAMPINO_FRASCATI,
    nowHHMM,
    isCustomSlot
  );
  const cotralFrascati = mergeCotralCandidates(
    cotralFrascatiGrotta,
    'frascati_grottaferrata',
    dayMode,
    nowHHMM,
    suppressedKeys,
    isCustomSlot
  );
  const cotralAnagnina = mergeCotralCandidates(
    cotralAnagninaGrotta,
    'anagnina_grottaferrata',
    dayMode,
    nowHHMM,
    suppressedKeys,
    isCustomSlot
  );
  const atac515List = getAtac515ForDay('ciampino_anagnina', dayMode).filter(
    (b) => timeToMinutes(b.dep) >= timeToMinutes(nowHHMM) - 3
  );

  const plans: CommutePlan[] = [];

  // Piano A: Treno Ciampino -> Frascati + Cotral Frascati -> Grottaferrata
  for (const train of trainsCF.slice(0, 3)) {
    if (train.status === 'cancelled') {
      plans.push({
        id: `plan-a-canc-${train.id}`,
        label: 'Piano A · Treno Frascati + Cotral',
        badge: 'SOPPRESSO',
        cancelled: true,
        totalMinutes: 999,
        depTime: train.departureTime,
        arrTime: '--:--',
        waitMinutes: 0,
        legs: [
          {
            mode: 'train',
            title: `Treno ${train.lineBadge} ${train.trainNumber}`,
            fromLabel: 'Ciampino FS',
            toLabel: 'Frascati FS',
            depTime: train.departureTime,
            arrTime: train.estimatedArrivalTime,
            statusLabel: 'SOPPRESSO',
            statusKind: 'danger',
          },
        ],
      });
      continue;
    }

    const trainArrMins = timeToMinutes(train.estimatedArrivalTime);
    const matchingBus = cotralFrascati.find(
      (b) => timeToMinutes(b.dep) >= trainArrMins + 3
    );
    if (!matchingBus) continue;

    const depMins = timeToMinutes(train.departureTime);
    const arrMins = timeToMinutes(matchingBus.arr);
    const waitMinutes = timeToMinutes(matchingBus.dep) - trainArrMins;

    plans.push({
      id: `plan-a-${train.id}-${matchingBus.dep}`,
      label: 'Piano A · Treno Frascati + Cotral',
      badge: 'Via Frascati',
      totalMinutes: Math.max(1, arrMins - depMins),
      depTime: train.departureTime,
      arrTime: matchingBus.arr,
      waitMinutes,
      legs: [
        {
          mode: 'train',
          title: `Treno ${train.lineBadge} ${train.trainNumber}`,
          fromLabel: 'Ciampino FS',
          toLabel: 'Frascati FS',
          depTime: train.departureTime,
          arrTime: train.estimatedArrivalTime,
          statusLabel: train.statusLabel,
          statusKind: train.delayMinutes > 1 ? 'warn' : 'ok',
          detail: train.platform ? `Bin. ${train.platform}` : undefined,
        },
        {
          mode: 'cotral',
          title: matchingBus.busNumber ? `Cotral n. ${matchingBus.busNumber}` : 'Cotral',
          fromLabel: 'Frascati P.za Marconi',
          toLabel: 'Grottaferrata P.za Tulliano',
          depTime: matchingBus.dep,
          scheduledDepTime: matchingBus.scheduledDep,
          arrTime: matchingBus.arr,
          statusLabel: matchingBus.statusLabel,
          statusKind: matchingBus.statusKind,
          origin: matchingBus.origin ?? undefined,
          detail: `Dir. ${matchingBus.dest}`,
          rideId: matchingBus.rideId,
          isLive: matchingBus.isLive,
          suppressKey: makeBusSuppressKey('frascati_grottaferrata', matchingBus.dep),
        },
      ],
    });
  }

  // Piano B: ATAC 515 (Kennedy/Ciampino FS -> Anagnina) + Cotral (Anagnina -> Grottaferrata)
  for (const bus515 of atac515List.slice(0, 3)) {
    const arr515Mins = timeToMinutes(bus515.arr);
    const matchingCotral = cotralAnagnina.find(
      (c) => timeToMinutes(c.dep) >= arr515Mins + 4
    );
    if (!matchingCotral) continue;

    const depMins = timeToMinutes(bus515.dep);
    const arrMins = timeToMinutes(matchingCotral.arr);
    const waitMinutes = timeToMinutes(matchingCotral.dep) - arr515Mins;

    plans.push({
      id: `plan-b-${bus515.dep}-${matchingCotral.dep}`,
      label: 'Piano B · ATAC 515 + Cotral Anagnina',
      badge: 'Via Anagnina',
      totalMinutes: Math.max(1, arrMins - depMins),
      depTime: bus515.dep,
      arrTime: matchingCotral.arr,
      waitMinutes,
      legs: [
        {
          mode: 'atac515',
          title: 'Bus ATAC 515',
          fromLabel: 'Kennedy / Stazione FS Ciampino',
          toLabel: 'Anagnina (MA)',
          depTime: bus515.dep,
          arrTime: bus515.arr,
          statusLabel: 'Orario programmato ATAC',
          statusKind: 'sched',
        },
        {
          mode: 'cotral',
          title: matchingCotral.busNumber
            ? `Cotral n. ${matchingCotral.busNumber}`
            : 'Cotral',
          fromLabel: 'Roma Anagnina (f3582)',
          toLabel: 'Grottaferrata P.za Tulliano',
          depTime: matchingCotral.dep,
          scheduledDepTime: matchingCotral.scheduledDep,
          arrTime: matchingCotral.arr,
          statusLabel: matchingCotral.statusLabel,
          statusKind: matchingCotral.statusKind,
          origin: matchingCotral.origin ?? undefined,
          detail: `Dir. ${matchingCotral.dest}`,
          rideId: matchingCotral.rideId,
          isLive: matchingCotral.isLive,
          suppressKey: makeBusSuppressKey('anagnina_grottaferrata', matchingCotral.dep),
        },
      ],
    });
  }

  const valid = plans
    .filter((p) => !p.cancelled)
    .sort((a, b) => timeToMinutes(a.arrTime) - timeToMinutes(b.arrTime));
  if (valid[0]) valid[0].recommended = true;

  const cancelled = plans.filter((p) => p.cancelled);
  return { plans: [...cancelled, ...valid].slice(0, 6), cancelledTrainAlert };
}

export function buildReturnPlans(params: {
  nowHHMM: string;
  isCustomSlot?: boolean;
  dayMode: DayMode;
  cotralGrottaFrascati: BusDeparture[];
  cotralGrottaAnagnina: BusDeparture[];
  cotralGrottaMarinoAlbano: BusDeparture[];
  trainsFrascatiCiampino: TrainDeparture[];
  trainsMarinoCiampino: TrainDeparture[];
  trainsAlbanoCiampino: TrainDeparture[];
  suppressedKeys?: Set<string>;
}): CommutePlan[] {
  const {
    nowHHMM,
    isCustomSlot = false,
    dayMode,
    cotralGrottaFrascati,
    cotralGrottaAnagnina,
    cotralGrottaMarinoAlbano,
    trainsFrascatiCiampino,
    trainsMarinoCiampino,
    trainsAlbanoCiampino,
    suppressedKeys = new Set<string>(),
  } = params;

  const plans: CommutePlan[] = [];
  const trainsFC = mergeTrainCandidates(
    trainsFrascatiCiampino,
    STATIC_FL4_FRASCATI_CIAMPINO,
    nowHHMM,
    isCustomSlot
  );
  const trainsMC = mergeTrainCandidates(
    trainsMarinoCiampino,
    STATIC_FL4_MARINO_CIAMPINO,
    nowHHMM,
    isCustomSlot
  );
  const trainsAC = mergeTrainCandidates(
    trainsAlbanoCiampino,
    STATIC_FL4_ALBANO_CIAMPINO,
    nowHHMM,
    isCustomSlot
  );

  // 1. Via Frascati: Cotral -> Frascati + Treno -> Ciampino
  const cFrascati = mergeCotralCandidates(
    cotralGrottaFrascati,
    'grottaferrata_frascati',
    dayMode,
    nowHHMM,
    suppressedKeys,
    isCustomSlot
  );
  for (const bus of cFrascati.slice(0, 3)) {
    const busArrMins = timeToMinutes(bus.arr);
    const train = trainsFC.find(
      (t) =>
        t.status !== 'cancelled' &&
        timeToMinutes(t.departureTime) >= busArrMins + 4
    );
    if (!train) continue;

    plans.push({
      id: `ret-frascati-${bus.dep}-${train.id}`,
      label: 'Via Frascati · Cotral + Treno FL4',
      badge: 'Via Frascati',
      totalMinutes: Math.max(
        1,
        timeToMinutes(train.estimatedArrivalTime) - timeToMinutes(bus.dep)
      ),
      depTime: bus.dep,
      arrTime: train.estimatedArrivalTime,
      waitMinutes: timeToMinutes(train.departureTime) - busArrMins,
      legs: [
        {
          mode: 'cotral',
          title: bus.busNumber ? `Cotral n. ${bus.busNumber}` : 'Cotral',
          fromLabel: 'Grottaferrata P.za Tulliano',
          toLabel: 'Frascati P.za Marconi',
          depTime: bus.dep,
          scheduledDepTime: bus.scheduledDep,
          arrTime: bus.arr,
          statusLabel: bus.statusLabel,
          statusKind: bus.statusKind,
          origin: bus.origin ?? undefined,
          detail: `Dir. ${bus.dest}`,
          rideId: bus.rideId,
          isLive: bus.isLive,
          suppressKey: makeBusSuppressKey('grottaferrata_frascati', bus.dep),
        },
        {
          mode: 'train',
          title: `Treno ${train.lineBadge} ${train.trainNumber}`,
          fromLabel: 'Frascati FS',
          toLabel: 'Ciampino FS',
          depTime: train.departureTime,
          arrTime: train.estimatedArrivalTime,
          statusLabel: train.statusLabel,
          statusKind: train.delayMinutes > 1 ? 'warn' : 'ok',
          detail: train.platform ? `Bin. ${train.platform}` : undefined,
        },
      ],
    });
  }

  // 2. Via Anagnina: Cotral -> Anagnina + ATAC 515 -> Kennedy/Ciampino FS
  const cAnagnina = mergeCotralCandidates(
    cotralGrottaAnagnina,
    'grottaferrata_anagnina',
    dayMode,
    nowHHMM,
    suppressedKeys,
    isCustomSlot
  );
  const atacReturnList = getAtac515ForDay('anagnina_ciampino', dayMode);
  for (const bus of cAnagnina.slice(0, 3)) {
    const busArrMins = timeToMinutes(bus.arr);
    const bus515 = atacReturnList.find(
      (b) => timeToMinutes(b.dep) >= busArrMins + 4
    );
    if (!bus515) continue;

    plans.push({
      id: `ret-anagnina-${bus.dep}-${bus515.dep}`,
      label: 'Via Anagnina · Cotral + ATAC 515',
      badge: 'Via Anagnina + 515',
      totalMinutes: Math.max(
        1,
        timeToMinutes(bus515.arr) - timeToMinutes(bus.dep)
      ),
      depTime: bus.dep,
      arrTime: bus515.arr,
      waitMinutes: timeToMinutes(bus515.dep) - busArrMins,
      legs: [
        {
          mode: 'cotral',
          title: bus.busNumber ? `Cotral n. ${bus.busNumber}` : 'Cotral',
          fromLabel: 'Grottaferrata P.za Tulliano',
          toLabel: 'Roma Anagnina (MA)',
          depTime: bus.dep,
          scheduledDepTime: bus.scheduledDep,
          arrTime: bus.arr,
          statusLabel: bus.statusLabel,
          statusKind: bus.statusKind,
          origin: bus.origin ?? undefined,
          detail: `Dir. ${bus.dest}`,
          rideId: bus.rideId,
          isLive: bus.isLive,
          suppressKey: makeBusSuppressKey('grottaferrata_anagnina', bus.dep),
        },
        {
          mode: 'atac515',
          title: 'Bus ATAC 515',
          fromLabel: 'Anagnina (MA)',
          toLabel: 'Kennedy / Stazione FS Ciampino',
          depTime: bus515.dep,
          arrTime: bus515.arr,
          statusLabel: 'Orario programmato ATAC',
          statusKind: 'sched',
        },
      ],
    });
  }

  // 3. Via Albano / Marino: Cotral -> Albano/Marino + Treno FL4 -> Ciampino
  const cAlbano = mergeCotralCandidates(
    cotralGrottaMarinoAlbano,
    'grottaferrata_albano',
    dayMode,
    nowHHMM,
    suppressedKeys,
    isCustomSlot
  );
  for (const bus of cAlbano.slice(0, 3)) {
    const busArrMins = timeToMinutes(bus.arr);
    const trainAlbano = trainsAC.find(
      (t) =>
        t.status !== 'cancelled' &&
        timeToMinutes(t.departureTime) >= busArrMins + 5
    );
    const trainMarino = trainsMC.find(
      (t) =>
        t.status !== 'cancelled' &&
        timeToMinutes(t.departureTime) >= timeToMinutes(bus.dep) + 15
    );

    const chosenTrain = trainAlbano ?? trainMarino;
    const hubName = trainAlbano ? 'Albano Laziale FS' : 'Marino Laziale FS';
    const busArrEst = trainAlbano
      ? bus.arr
      : `${String(Math.floor((timeToMinutes(bus.dep) + 11) / 60) % 24).padStart(2, '0')}:${String((timeToMinutes(bus.dep) + 11) % 60).padStart(2, '0')}`;
    if (!chosenTrain) continue;

    plans.push({
      id: `ret-castelli-${bus.dep}-${chosenTrain.id}`,
      label: `Via ${trainAlbano ? 'Albano' : 'Marino'} · Cotral + Treno FL4`,
      badge: trainAlbano ? 'Via Albano' : 'Via Marino',
      totalMinutes: Math.max(
        1,
        timeToMinutes(chosenTrain.estimatedArrivalTime) - timeToMinutes(bus.dep)
      ),
      depTime: bus.dep,
      arrTime: chosenTrain.estimatedArrivalTime,
      waitMinutes: timeToMinutes(chosenTrain.departureTime) - timeToMinutes(busArrEst),
      legs: [
        {
          mode: 'cotral',
          title: bus.busNumber ? `Cotral n. ${bus.busNumber}` : 'Cotral',
          fromLabel: 'Grottaferrata P.za Tulliano',
          toLabel: hubName,
          depTime: bus.dep,
          scheduledDepTime: bus.scheduledDep,
          arrTime: busArrEst,
          statusLabel: bus.statusLabel,
          statusKind: bus.statusKind,
          origin: bus.origin ?? undefined,
          detail: `Dir. ${bus.dest}`,
          rideId: bus.rideId,
          isLive: bus.isLive,
          suppressKey: makeBusSuppressKey('grottaferrata_albano', bus.dep),
        },
        {
          mode: 'train',
          title: `Treno ${chosenTrain.lineBadge} ${chosenTrain.trainNumber}`,
          fromLabel: hubName,
          toLabel: 'Ciampino FS',
          depTime: chosenTrain.departureTime,
          arrTime: chosenTrain.estimatedArrivalTime,
          statusLabel: chosenTrain.statusLabel,
          statusKind: chosenTrain.delayMinutes > 1 ? 'warn' : 'ok',
          detail: chosenTrain.platform ? `Bin. ${chosenTrain.platform}` : undefined,
        },
      ],
    });
  }

  const sorted = plans.sort(
    (a, b) => timeToMinutes(a.arrTime) - timeToMinutes(b.arrTime)
  );
  if (sorted[0]) sorted[0].recommended = true;
  return sorted.slice(0, 8);
}
