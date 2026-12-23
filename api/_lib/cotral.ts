import https from 'node:https';
import type {
  BusDeparture,
  BusesResponse,
  BusStatus,
  CotralCorridorId,
  RideStop,
  RideTimelineResponse,
} from '../../src/types/commute.js';

const COTRAL_BASE_URL = 'https://cotralspa.it/bus-in-tempo-reale/';
const ROME_TZ = 'Europe/Rome';

interface RawCotralCard {
  stopId: string;
  isLive: boolean;
  scheduledTime: string;
  busNumber: string | null;
  destination: string;
  destinationCode: string | null;
  crowding: string | null;
  liveStatusText: string;
  estimatedTime: string | null;
  delayMinutes: number | null;
  accessible: boolean;
}

const VALID_CORRIDORS: CotralCorridorId[] = [
  'frascati_grottaferrata',
  'grottaferrata_frascati',
  'anagnina_grottaferrata',
  'grottaferrata_anagnina',
  'grottaferrata_marino',
  'grottaferrata_albano',
];

export function parseCorridorParam(param: unknown): CotralCorridorId {
  if (typeof param === 'string' && VALID_CORRIDORS.includes(param as CotralCorridorId)) {
    return param as CotralCorridorId;
  }
  return 'frascati_grottaferrata';
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function addMinutesToTime(hhmm: string, deltaMinutes: number): string {
  const total = (timeToMinutes(hhmm) + deltaMinutes + 24 * 60) % (24 * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function diffMinutes(targetHHMM: string, baseHHMM: string): number {
  let diff = timeToMinutes(targetHHMM) - timeToMinutes(baseHHMM);
  if (diff < -180) diff += 24 * 60;
  if (diff > 720) diff -= 24 * 60;
  return diff;
}

function getRomeNowParts(): { year: number; month: number; day: number; hour: number; minute: number } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: ROME_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') % 24,
    minute: get('minute'),
  };
}

function computeRomeEpochMs(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  const nowRome = getRomeNowParts();
  const nowMinutes = nowRome.hour * 60 + nowRome.minute;
  const targetMinutes = h * 60 + m;
  let dayOffset = 0;
  if (targetMinutes < nowMinutes - 90) dayOffset = 1;

  const nowUtc = Date.now();
  const romeUtcApprox = Date.UTC(
    nowRome.year,
    nowRome.month - 1,
    nowRome.day,
    nowRome.hour,
    nowRome.minute
  );
  const tzOffsetMs = romeUtcApprox - nowUtc;
  const targetAsUtc = Date.UTC(nowRome.year, nowRome.month - 1, nowRome.day + dayOffset, h, m);
  return targetAsUtc - tzOffsetMs;
}

function parseCotralStopHtml(html: string): RawCotralCard[] {
  const cards: RawCotralCard[] = [];
  const cardParts = html.split('data-tw-controller="single-stop"');

  for (let i = 1; i < cardParts.length; i++) {
    const chunk = cardParts[i].slice(0, 3500);
    const stopIdMatch = chunk.match(/data-stop-id="([^"]+)"/);
    const isLiveMatch = chunk.match(/data-is-live="(true|false)"/i);
    const timeMatch = chunk.match(/text-h-24[^>]*>\s*(\d{1,2}:\d{2})\s*<\/p>/);
    if (!timeMatch) continue;

    const scheduledTime = timeMatch[1].padStart(5, '0');
    const busNumMatch = chunk.match(/Bus n\.\s*<span[^>]*>\s*([^<]*)\s*<\/span>/i);
    const busNumberRaw = busNumMatch ? stripTags(busNumMatch[1]) : '';
    const busNumber = busNumberRaw.length > 0 ? busNumberRaw : null;

    const destMatch = chunk.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const destinationFull = destMatch ? stripTags(destMatch[1]) : 'Destinazione sconosciuta';
    const destCodeMatch = destinationFull.match(/\((f\d+)\)\s*$/i);
    const destinationCode = destCodeMatch ? destCodeMatch[1].toLowerCase() : null;
    const destination = destinationFull.replace(/\s*\(f\d+\)\s*$/i, '').trim();

    const crowdingMatch = chunk.match(/Live:\s*<\/span>\s*([^<]+)<\/p>/i);
    const crowding = crowdingMatch ? stripTags(crowdingMatch[1]) : null;

    const statusMatches = [...chunk.matchAll(/<p[^>]*text-c-14[^>]*>([\s\S]*?)<\/p>/gi)];
    let liveStatusText = 'Orario programmato';
    for (const m of statusMatches) {
      const txt = stripTags(m[1]);
      if (!txt || txt.startsWith('Live:')) continue;
      liveStatusText = txt;
    }

    let estimatedTime: string | null = null;
    let delayMinutes: number | null = null;
    const etaMatch = liveStatusText.match(/(\d{1,2}:\d{2})/);
    if (etaMatch) {
      estimatedTime = etaMatch[1].padStart(5, '0');
      delayMinutes = diffMinutes(estimatedTime, scheduledTime);
    } else if (/in orario/i.test(liveStatusText)) {
      estimatedTime = scheduledTime;
      delayMinutes = 0;
    }

    cards.push({
      stopId: stopIdMatch ? stopIdMatch[1] : `${scheduledTime}-${i}`,
      isLive: isLiveMatch ? isLiveMatch[1].toLowerCase() === 'true' : false,
      scheduledTime,
      busNumber,
      destination,
      destinationCode,
      crowding,
      liveStatusText,
      estimatedTime,
      delayMinutes,
      accessible: chunk.includes('#icon-accessibility'),
    });
  }

  return cards;
}

function fetchWithHttpsFallback(url: string, headers: Record<string, string>): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { headers, timeout: 10_000, rejectUnauthorized: false },
      (res) => {
        if ((res.statusCode ?? 500) >= 400) {
          reject(new Error(`Cotral HTTP ${res.statusCode}`));
          res.resume();
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      }
    );
    req.on('timeout', () => req.destroy(new Error('Cotral HTTPS timeout')));
    req.on('error', reject);
  });
}

async function fetchUrlText(url: string, accept: string): Promise<string> {
  const headers: Record<string, string> = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    Accept: accept,
    'Accept-Language': 'it-IT,it;q=0.9,en;q=0.8',
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(url, { signal: controller.signal, headers });
    if (!res.ok) throw new Error(`Cotral HTTP ${res.status}`);
    return await res.text();
  } catch (err) {
    const causeCode =
      err instanceof Error && 'cause' in err && err.cause && typeof err.cause === 'object' && 'code' in err.cause
        ? String((err.cause as { code?: unknown }).code)
        : '';
    if (causeCode === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || causeCode === 'CERT_HAS_EXPIRED') {
      return await fetchWithHttpsFallback(url, headers);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPalinaHtml(palinaCode: string, palinaName: string): Promise<string> {
  const url = `${COTRAL_BASE_URL}?codicePalina=${encodeURIComponent(
    palinaCode
  )}&nomePalina=${encodeURIComponent(palinaName)}`;
  return fetchUrlText(url, 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8');
}

function classifyStatus(card: RawCotralCard): BusStatus {
  if (card.delayMinutes !== null) return card.delayMinutes > 1 ? 'delayed' : 'on-time';
  if (/tempo reale non disponibile/i.test(card.liveStatusText)) return 'scheduled';
  return 'unknown';
}

const CORRIDOR_CONFIG: Record<
  CotralCorridorId,
  {
    originPalina: string;
    originLabel: string;
    targetPalina?: string;
    targetLabel?: string;
    estMinutes: number;
    matchesDirect: (card: RawCotralCard) => boolean;
  }
> = {
  frascati_grottaferrata: {
    originPalina: 'f12858',
    originLabel: 'FRASCATI | Piazza Marconi',
    targetPalina: 'f12810',
    targetLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 13,
    matchesDirect: (c) => {
      const d = c.destination.toUpperCase();
      return (
        d.includes('ALBANO') ||
        d.includes('VELLETRI') ||
        d.includes('GROTTAFERRATA') ||
        d.includes('MARINO') ||
        d.includes('CASTEL GANDOLFO') ||
        d.includes('GENZANO') ||
        d.includes('ARICCIA') ||
        d.includes('POMEZIA') ||
        d.includes('TORVAIANICA')
      );
    },
  },
  grottaferrata_frascati: {
    originPalina: 'f12845',
    originLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 13,
    matchesDirect: (c) =>
      c.destination.toUpperCase().includes('FRASCATI') || c.destinationCode === 'f12858',
  },
  anagnina_grottaferrata: {
    originPalina: 'f3583',
    originLabel: 'ROMA | Anagnina (Metro A)',
    targetPalina: 'f12810',
    targetLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 22,
    matchesDirect: (c) => {
      const d = c.destination.toUpperCase();
      return (
        d.includes('GROTTAFERRATA') ||
        d.includes('ROCCA DI PAPA') ||
        d.includes('ROCCA PRIORA') ||
        d.includes('FRASCATI') ||
        d.includes('COLLEFERRO') ||
        d.includes('MARINO')
      );
    },
  },
  grottaferrata_anagnina: {
    originPalina: 'f12845',
    originLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 22,
    matchesDirect: (c) =>
      c.destination.toUpperCase().includes('ANAGNINA') ||
      c.destinationCode === 'f3582' ||
      c.destinationCode === 'f3583',
  },
  grottaferrata_marino: {
    originPalina: 'f12810',
    originLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 11,
    matchesDirect: (c) => {
      const d = c.destination.toUpperCase();
      return (
        d.includes('MARINO') ||
        d.includes('ALBANO') ||
        d.includes('VELLETRI') ||
        d.includes('CASTEL GANDOLFO') ||
        d.includes('POMEZIA') ||
        d.includes('TORVAIANICA')
      );
    },
  },
  grottaferrata_albano: {
    originPalina: 'f12810',
    originLabel: 'GROTTAFERRATA | Piazza Tulliano',
    estMinutes: 23,
    matchesDirect: (c) => {
      const d = c.destination.toUpperCase();
      return d.includes('ALBANO') || d.includes('VELLETRI') || d.includes('GENZANO') || d.includes('ARICCIA');
    },
  },
};

export async function fetchLiveBuses(corridor: CotralCorridorId): Promise<BusesResponse> {
  const cfg = CORRIDOR_CONFIG[corridor];
  const fetchedAt = new Date().toISOString();
  const cotralUrl = `${COTRAL_BASE_URL}?codicePalina=${cfg.originPalina}&nomePalina=${encodeURIComponent(
    cfg.originLabel
  )}`;

  const [originHtml, targetHtml] = await Promise.all([
    fetchPalinaHtml(cfg.originPalina, cfg.originLabel),
    cfg.targetPalina && cfg.targetLabel
      ? fetchPalinaHtml(cfg.targetPalina, cfg.targetLabel)
      : Promise.resolve(null),
  ]);

  const originCards = parseCotralStopHtml(originHtml);
  const targetByBus = new Map<string, RawCotralCard>();
  if (targetHtml) {
    for (const tc of parseCotralStopHtml(targetHtml)) {
      if (tc.busNumber) targetByBus.set(tc.busNumber, tc);
    }
  }

  const buses: BusDeparture[] = originCards.map((card, idx) => {
    const matchedTarget = card.busNumber ? targetByBus.get(card.busNumber) : undefined;
    const isDirectRoute = Boolean(matchedTarget) || cfg.matchesDirect(card);
    const depTime = card.estimatedTime ?? card.scheduledTime;
    const arrivalTime = matchedTarget
      ? matchedTarget.estimatedTime ?? matchedTarget.scheduledTime
      : isDirectRoute
        ? addMinutesToTime(depTime, cfg.estMinutes)
        : null;

    return {
      id: `${card.stopId}-${idx}`,
      rideId: card.stopId,
      busNumber: card.busNumber,
      origin: null,
      destination: card.destination,
      destinationCode: card.destinationCode,
      scheduledTime: card.scheduledTime,
      estimatedTime: card.estimatedTime,
      delayMinutes: card.delayMinutes,
      arrivalTime,
      arrivalIsEstimated: !matchedTarget,
      departureEpochMs: computeRomeEpochMs(depTime),
      status: classifyStatus(card),
      liveStatusText: card.liveStatusText,
      crowding: card.crowding,
      accessible: card.accessible,
      isLive: card.isLive,
      isDirectRoute,
      originPalina: cfg.originPalina,
    };
  });

  // Enrich direct buses with their origin stop ("Da ...") in parallel
  const directCandidates = buses.filter((b) => b.isDirectRoute && /^\d+$/.test(b.rideId)).slice(0, 8);
  await Promise.all(
    directCandidates.map(async (b) => {
      try {
        const rideUrl = `https://cotralspa.it/wp-json/cotral/v1/get-bus-ride?id=${encodeURIComponent(
          b.rideId
        )}&isLive=${b.isLive ? 'true' : 'false'}`;
        const raw = await fetchUrlText(rideUrl, 'application/json');
        const parsed = JSON.parse(raw) as { busDepartureArrive?: string };
        const firstPart = (parsed.busDepartureArrive ?? '').split(/<br\s*\/?>/i)[0] ?? '';
        const cleanOrigin = stripTags(firstPart).replace(/\s*\(f\d+\)\s*$/i, '').trim();
        if (cleanOrigin) b.origin = cleanOrigin;
      } catch {
        // Ignore individual ride lookup errors
      }
    })
  );

  return {
    source: 'live',
    corridor,
    originPalina: cfg.originPalina,
    cotralUrl,
    fetchedAt,
    buses,
  };
}

export async function fetchRideTimeline(
  rideId: string,
  isLive = true
): Promise<RideTimelineResponse> {
  const url = `https://cotralspa.it/wp-json/cotral/v1/get-bus-ride?id=${encodeURIComponent(
    rideId
  )}&isLive=${isLive ? 'true' : 'false'}`;

  const rawJson = await fetchUrlText(url, 'application/json');
  const parsed = JSON.parse(rawJson) as {
    busNumber?: string;
    busDepartureArrive?: string;
    response?: string;
  };

  const html = parsed.response ?? '';
  const stops: RideStop[] = [];
  const blocks = html.split('<div class="relative flex flex-row items-center gap-11">');

  for (let i = 1; i < blocks.length; i++) {
    const chunk = blocks[i];
    const h4Match = chunk.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i);
    if (!h4Match) continue;

    const h4Inner = h4Match[1];
    const statusMatch = h4Inner.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const statusText = statusMatch ? stripTags(statusMatch[1]) : '';
    const stopLabelRaw = stripTags(h4Inner.replace(/<p[^>]*>[\s\S]*?<\/p>/gi, ''));
    const palinaMatch = stopLabelRaw.match(/\((f\d+)\)\s*$/i);
    const palinaCode = palinaMatch ? palinaMatch[1].toLowerCase() : null;
    const name = stopLabelRaw.replace(/\s*\(f\d+\)\s*$/i, '').trim();

    const schedMatch = chunk.match(/<p[^>]*text-primary-blue-dark-70[^>]*>\s*(\d{1,2}:\d{2})\s*<\/p>/i);
    const scheduledTime = schedMatch ? schedMatch[1].padStart(5, '0') : '';
    const passed = chunk.includes('bg-primary-blue-light') || /arrivato\s+alle/i.test(statusText);

    stops.push({
      name,
      palinaCode,
      scheduledTime,
      statusText: statusText || (passed ? 'Transitato' : 'Previsto'),
      passed,
    });
  }

  let lastPassedStop: RideStop | null = null;
  for (const s of stops) {
    if (s.passed) lastPassedStop = s;
  }
  const nextStop = stops.find((s) => !s.passed) ?? null;
  const busNumMatch = (parsed.busNumber ?? '').match(/(\d+)/);

  return {
    rideId,
    busNumber: busNumMatch ? busNumMatch[1] : null,
    routeLabel: stripTags((parsed.busDepartureArrive ?? '').replace(/<br\s*\/?>/gi, ' → ')),
    lastPassedStop,
    nextStop,
    stops,
  };
}
