import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Bus,
  CalendarClock,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Navigation,
  Radio,
  RefreshCw,
  TrainFront,
  X,
} from 'lucide-react';
import {
  buildMorningPlans,
  buildReturnPlans,
  getAtac515ForDay,
  getCotralScheduleForDay,
  getNowRomeHHMM,
  getSuppressedBusKeys,
  getTodayDayMode,
  loadBuses,
  loadRideTimeline,
  loadTrains,
  makeBusSuppressKey,
  toggleSuppressedBusKey,
  type DayMode,
} from './services/commuteService';
import type {
  BusDeparture,
  BusesResponse,
  CommutePlan,
  CotralCorridorId,
  RideTimelineResponse,
  StationId,
  TrainDeparture,
  TrainsApiResponse,
} from './types/commute';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type MainTab = 'commute' | 'trains' | 'buses';
type CommuteDir = 'to_work' | 'to_home';
type BusSubTab = 'live' | 'schedule';

const STATION_LABELS: Record<StationId, string> = {
  ciampino: 'Ciampino FS',
  frascati: 'Frascati FS',
  termini: 'Roma Termini',
  marino: 'Marino Laziale FS',
  albano: 'Albano Laziale FS',
};

const CORRIDOR_LABELS: Record<CotralCorridorId, string> = {
  frascati_grottaferrata: 'Frascati FS → P.za Tulliano',
  grottaferrata_frascati: 'P.za Tulliano → Frascati FS',
  anagnina_grottaferrata: 'Anagnina MA → P.za Tulliano',
  grottaferrata_anagnina: 'P.za Tulliano → Anagnina MA',
  grottaferrata_marino: 'P.za Tulliano → Marino FS',
  grottaferrata_albano: 'P.za Tulliano → Albano FS',
};

export function App() {
  const [mainTab, setMainTab] = useState<MainTab>('commute');
  const [commuteDir, setCommuteDir] = useState<CommuteDir>(() => {
    const h = new Date().getHours();
    return h >= 13 ? 'to_home' : 'to_work';
  });
  const [dayMode, setDayMode] = useState<DayMode>(() => getTodayDayMode());
  const [searchTime, setSearchTime] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [nowHHMM, setNowHHMM] = useState<string>(() => getNowRomeHHMM());
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Commute data
  const [tCiampinoFrascati, setTCiampinoFrascati] = useState<TrainsApiResponse | null>(null);
  const [tFrascatiCiampino, setTFrascatiCiampino] = useState<TrainsApiResponse | null>(null);
  const [tMarinoCiampino, setTMarinoCiampino] = useState<TrainsApiResponse | null>(null);
  const [tAlbanoCiampino, setTAlbanoCiampino] = useState<TrainsApiResponse | null>(null);
  const [bFrascatiGrotta, setBFrascatiGrotta] = useState<BusesResponse | null>(null);
  const [bGrottaFrascati, setBGrottaFrascati] = useState<BusesResponse | null>(null);
  const [bAnagninaGrotta, setBAnagninaGrotta] = useState<BusesResponse | null>(null);
  const [bGrottaAnagnina, setBGrottaAnagnina] = useState<BusesResponse | null>(null);
  const [bGrottaAlbano, setBGrottaAlbano] = useState<BusesResponse | null>(null);

  // Standalone Trains tab
  const [trainFrom, setTrainFrom] = useState<StationId>('ciampino');
  const [trainTo, setTrainTo] = useState<StationId>('frascati');
  const [standaloneTrains, setStandaloneTrains] = useState<TrainsApiResponse | null>(null);

  // Standalone Buses tab
  const [busSubTab, setBusSubTab] = useState<BusSubTab>('live');
  const [corridor, setCorridor] = useState<CotralCorridorId>('frascati_grottaferrata');
  const [scheduleTarget, setScheduleTarget] = useState<
    CotralCorridorId | 'atac515_to_anagnina' | 'atac515_to_ciampino'
  >('frascati_grottaferrata');
  const [hourFilter, setHourFilter] = useState<string>('ALL');
  const [standaloneBuses, setStandaloneBuses] = useState<BusesResponse | null>(null);

  // Ride timeline modal
  const [selectedRide, setSelectedRide] = useState<{
    rideId: string;
    isLive: boolean;
    title: string;
    suppressKey?: string;
  } | null>(null);
  const [suppressedKeys, setSuppressedKeys] = useState<Set<string>>(() =>
    getSuppressedBusKeys()
  );
  const [timeline, setTimeline] = useState<RideTimelineResponse | null>(null);
  const [timelineLoading, setTimelineLoading] = useState<boolean>(false);
  const [timelineError, setTimelineError] = useState<string | null>(null);

  const refreshCommute = useCallback(async () => {
    setLoading(true);
    setNowHHMM(getNowRomeHHMM());
    if (commuteDir === 'to_work') {
      const [tcf, bfg, bag] = await Promise.all([
        loadTrains('ciampino', 'frascati'),
        loadBuses('frascati_grottaferrata'),
        loadBuses('anagnina_grottaferrata'),
      ]);
      setTCiampinoFrascati(tcf);
      setBFrascatiGrotta(bfg);
      setBAnagninaGrotta(bag);
    } else {
      const [tfc, tmc, tac, bgf, bga, bgalb] = await Promise.all([
        loadTrains('frascati', 'ciampino'),
        loadTrains('marino', 'ciampino'),
        loadTrains('albano', 'ciampino'),
        loadBuses('grottaferrata_frascati'),
        loadBuses('grottaferrata_anagnina'),
        loadBuses('grottaferrata_albano'),
      ]);
      setTFrascatiCiampino(tfc);
      setTMarinoCiampino(tmc);
      setTAlbanoCiampino(tac);
      setBGrottaFrascati(bgf);
      setBGrottaAnagnina(bga);
      setBGrottaAlbano(bgalb);
    }
    setLoading(false);
  }, [commuteDir]);

  useEffect(() => {
    if (mainTab === 'commute') {
      void refreshCommute();
    }
  }, [mainTab, refreshCommute]);

  useEffect(() => {
    if (mainTab !== 'trains') return;
    setLoading(true);
    void loadTrains(trainFrom, trainTo).then((res) => {
      setStandaloneTrains(res);
      setLoading(false);
    });
  }, [mainTab, trainFrom, trainTo]);

  useEffect(() => {
    if (mainTab !== 'buses' || busSubTab !== 'live') return;
    setLoading(true);
    void loadBuses(corridor).then((res) => {
      setStandaloneBuses(res);
      setLoading(false);
    });
  }, [mainTab, busSubTab, corridor]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowHHMM(getNowRomeHHMM());
    }, 20_000);
    const refreshActive = () => {
      if (mainTab === 'commute') void refreshCommute();
      else if (mainTab === 'trains') {
        void loadTrains(trainFrom, trainTo).then(setStandaloneTrains);
      } else if (mainTab === 'buses' && busSubTab === 'live') {
        void loadBuses(corridor).then(setStandaloneBuses);
      }
    };
    const refreshId = window.setInterval(refreshActive, 45_000);
    const onVis = () => {
      if (document.visibilityState === 'visible') refreshActive();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      window.clearInterval(refreshId);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [mainTab, refreshCommute, trainFrom, trainTo, busSubTab, corridor]);

  useEffect(() => {
    if (!selectedRide || !selectedRide.rideId) {
      setTimeline(null);
      setTimelineLoading(false);
      setTimelineError(null);
      return;
    }
    let cancelled = false;
    setTimelineLoading(true);
    setTimelineError(null);
    loadRideTimeline(selectedRide.rideId, selectedRide.isLive)
      .then((res) => {
        if (!cancelled) {
          setTimeline(res);
          setTimelineLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTimelineError('Timeline non disponibile per questa corsa.');
          setTimelineLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedRide]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') setInstallPrompt(null);
  };

  const effectiveTime = searchTime ?? nowHHMM;
  const isCustomSlot = searchTime !== null;

  const morningResult = useMemo(
    () =>
      buildMorningPlans({
        nowHHMM: effectiveTime,
        isCustomSlot,
        dayMode,
        trainsCiampinoFrascati: tCiampinoFrascati?.trains ?? [],
        cotralFrascatiGrotta: bFrascatiGrotta?.buses ?? [],
        cotralAnagninaGrotta: bAnagninaGrotta?.buses ?? [],
        suppressedKeys,
      }),
    [effectiveTime, isCustomSlot, dayMode, tCiampinoFrascati, bFrascatiGrotta, bAnagninaGrotta, suppressedKeys]
  );

  const returnPlans: CommutePlan[] = useMemo(
    () =>
      buildReturnPlans({
        nowHHMM: effectiveTime,
        isCustomSlot,
        dayMode,
        cotralGrottaFrascati: bGrottaFrascati?.buses ?? [],
        cotralGrottaAnagnina: bGrottaAnagnina?.buses ?? [],
        cotralGrottaMarinoAlbano: bGrottaAlbano?.buses ?? [],
        trainsFrascatiCiampino: tFrascatiCiampino?.trains ?? [],
        trainsMarinoCiampino: tMarinoCiampino?.trains ?? [],
        trainsAlbanoCiampino: tAlbanoCiampino?.trains ?? [],
        suppressedKeys,
      }),
    [
      effectiveTime,
      isCustomSlot,
      dayMode,
      bGrottaFrascati,
      bGrottaAnagnina,
      bGrottaAlbano,
      tFrascatiCiampino,
      tMarinoCiampino,
      tAlbanoCiampino,
      suppressedKeys,
    ]
  );

  const scheduleRows = useMemo(() => {
    if (scheduleTarget === 'atac515_to_anagnina') {
      return getAtac515ForDay('ciampino_anagnina', dayMode).map((t) => ({
        dep: t.dep,
        arr: t.arr,
        origin: 'Ciampino FS',
        dest: 'Anagnina (MA) · ATAC 515',
      }));
    }
    if (scheduleTarget === 'atac515_to_ciampino') {
      return getAtac515ForDay('anagnina_ciampino', dayMode).map((t) => ({
        dep: t.dep,
        arr: t.arr,
        origin: 'Anagnina (MA)',
        dest: 'Kennedy / Stazione FS Ciampino · ATAC 515',
      }));
    }
    return getCotralScheduleForDay(scheduleTarget, dayMode).map((t) => ({
      dep: t.dep,
      arr: t.arr,
      origin: t.origin,
      dest: t.dest,
    }));
  }, [scheduleTarget, dayMode]);

  const scheduleHours = useMemo(() => {
    const s = new Set<string>();
    for (const r of scheduleRows) s.add(r.dep.slice(0, 2));
    return [...s].sort();
  }, [scheduleRows]);

  const filteredScheduleRows = useMemo(() => {
    if (hourFilter === 'ALL') return scheduleRows;
    return scheduleRows.filter((r) => r.dep.startsWith(`${hourFilter}:`));
  }, [scheduleRows, hourFilter]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <Compass size={20} />
          </div>
          <div>
            <h1>Pendolare · Ciampino ⇄ Grottaferrata</h1>
            <div className="brand-sub">
              <span>Treni FL4 · Cotral · ATAC 515</span>
              <span>· {nowHHMM}</span>
            </div>
          </div>
        </div>

        <div className="topbar-actions">
          {installPrompt && (
            <button
              type="button"
              className="icon-btn accent"
              onClick={() => void handleInstall()}
              title="Installa app"
            >
              <Download size={18} />
            </button>
          )}
          <button
            type="button"
            className={`icon-btn ${loading ? 'spinning' : ''}`}
            onClick={() => {
              if (mainTab === 'commute') void refreshCommute();
              else if (mainTab === 'trains') {
                setLoading(true);
                void loadTrains(trainFrom, trainTo).then((r) => {
                  setStandaloneTrains(r);
                  setLoading(false);
                });
              } else if (busSubTab === 'live') {
                setLoading(true);
                void loadBuses(corridor).then((r) => {
                  setStandaloneBuses(r);
                  setLoading(false);
                });
              }
            }}
            title="Aggiorna"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      <nav className="main-nav" aria-label="Sezioni app">
        <button
          type="button"
          className={`nav-btn ${mainTab === 'commute' ? 'active' : ''}`}
          onClick={() => setMainTab('commute')}
        >
          <Compass size={16} />
          <span>Casa ⇄ Lavoro</span>
        </button>
        <button
          type="button"
          className={`nav-btn ${mainTab === 'trains' ? 'active' : ''}`}
          onClick={() => setMainTab('trains')}
        >
          <TrainFront size={16} />
          <span>Treni FL4</span>
        </button>
        <button
          type="button"
          className={`nav-btn ${mainTab === 'buses' ? 'active' : ''}`}
          onClick={() => setMainTab('buses')}
        >
          <Bus size={16} />
          <span>Cotral & 515</span>
        </button>
      </nav>

      {mainTab === 'commute' && (
        <>
          <section className="card">
            <div className="dir-row">
              <button
                type="button"
                className={`dir-pill ${commuteDir === 'to_work' ? 'active' : ''}`}
                onClick={() => setCommuteDir('to_work')}
              >
                Casa → Lavoro (Andata)
              </button>
              <button
                type="button"
                className={`dir-pill ${commuteDir === 'to_home' ? 'active' : ''}`}
                onClick={() => setCommuteDir('to_home')}
              >
                Lavoro → Casa (Rientro)
              </button>
            </div>

            <div className="day-row">
              {(
                [
                  { id: 'feriale', label: 'Lun–Ven' },
                  { id: 'ridotto', label: 'Ridotto / Non scol.' },
                  { id: 'sabato', label: 'Sabato' },
                  { id: 'festivo', label: 'Festivi' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`mini-pill ${dayMode === d.id ? 'active' : ''}`}
                  onClick={() => setDayMode(d.id)}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="slot-row" aria-label="Cerca per fascia oraria">
              <button
                type="button"
                className={`slot-chip ${searchTime === null ? 'active' : ''}`}
                onClick={() => setSearchTime(null)}
              >
                Adesso
              </button>
              {(commuteDir === 'to_work'
                ? ['06:40', '07:30', '08:30', '09:30']
                : ['12:30', '14:00', '17:00', '18:30']
              ).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className={`slot-chip ${searchTime === slot ? 'active' : ''}`}
                  onClick={() => setSearchTime(slot)}
                >
                  {slot}
                </button>
              ))}
              <input
                type="time"
                className="slot-time-input"
                value={searchTime ?? effectiveTime}
                onChange={(e) => setSearchTime(e.target.value || null)}
                aria-label="Orario partenza personalizzato"
              />
            </div>

            {dayMode === 'ridotto' && (
              <div className="reduced-note">
                Modalità <strong>Feriale ridotto (chiusura scolastica)</strong> attiva: le
                corse Cotral riflettono le riduzioni delle vacanze.
              </div>
            )}
          </section>

          {commuteDir === 'to_work' && morningResult.cancelledTrainAlert && (
            <div className="alert-banner" role="alert">
              <AlertTriangle size={18} />
              <div>
                <strong>
                  Treno {morningResult.cancelledTrainAlert.lineBadge}{' '}
                  {morningResult.cancelledTrainAlert.trainNumber} (
                  {morningResult.cancelledTrainAlert.departureTime}) SOPPRESSO
                </strong>
                <p>
                  Usa il <strong>Piano B</strong> qui sotto: Bus ATAC 515 da Kennedy /
                  Stazione FS Ciampino → Anagnina + Cotral per Grottaferrata.
                </p>
              </div>
            </div>
          )}

          {loading ? (
            <div className="loading-card">
              <RefreshCw size={20} className="spinning" />
              <span>Calcolo combinazioni live Treni + Cotral + ATAC 515…</span>
            </div>
          ) : (
            <div className="plans-list">
              {(commuteDir === 'to_work' ? morningResult.plans : returnPlans).map(
                (plan) => (
                  <article
                    key={plan.id}
                    className={`plan-card ${plan.recommended ? 'recommended' : ''} ${
                      plan.cancelled ? 'cancelled' : ''
                    }`}
                  >
                    <div className="plan-head">
                      <span className="plan-badge">{plan.badge}</span>
                      {plan.recommended && (
                        <span className="rec-badge">Più veloce · Consigliato</span>
                      )}
                      {!plan.cancelled && (
                        <span className="plan-duration">{plan.totalMinutes} min</span>
                      )}
                    </div>

                    <div className="plan-summary">
                      <strong>
                        {plan.depTime} → {plan.arrTime}
                      </strong>
                      {!plan.cancelled && (
                        <span className="plan-wait">
                          Cambio: {plan.waitMinutes} min
                        </span>
                      )}
                    </div>

                    <div className="legs-list">
                      {plan.legs.map((leg, i) => (
                        <div
                          key={i}
                          className={`leg-row ${leg.rideId ? 'clickable' : ''}`}
                          onClick={() => {
                            if (leg.rideId || leg.suppressKey) {
                              setSelectedRide({
                                rideId: leg.rideId ?? '',
                                isLive: Boolean(leg.isLive),
                                title: `${leg.title} (${leg.depTime})`,
                                suppressKey: leg.suppressKey,
                              });
                            }
                          }}
                        >
                          <div className="leg-icon">
                            {leg.mode === 'train' ? (
                              <TrainFront size={15} />
                            ) : (
                              <Bus size={15} />
                            )}
                          </div>
                          <div className="leg-body">
                            <div className="leg-top">
                              <strong>{leg.title}</strong>
                              <span>
                                {leg.scheduledDepTime && (
                                  <s className="strike-time">{leg.scheduledDepTime}</s>
                                )}{' '}
                                {leg.depTime} → {leg.arrTime}
                              </span>
                            </div>
                            <div className="leg-sub">
                              <span>
                                {leg.fromLabel} → {leg.toLabel}
                              </span>
                              <span className={`chip ${leg.statusKind}`}>
                                {leg.statusLabel}
                              </span>
                            </div>
                            {leg.origin && (
                              <span className="origin-badge">
                                Da {leg.origin}
                              </span>
                            )}
                            {leg.detail && (
                              <span className="leg-detail">
                                {leg.detail}
                                {leg.rideId ? ' · tocca per ultimo passaggio' : ''}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </>
      )}

      {mainTab === 'trains' && (
        <>
          <section className="card">
            <div className="select-row">
              <select
                value={trainFrom}
                onChange={(e) => setTrainFrom(e.target.value as StationId)}
                aria-label="Stazione partenza"
              >
                {Object.entries(STATION_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    Da: {label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="swap-btn"
                onClick={() => {
                  setTrainFrom(trainTo);
                  setTrainTo(trainFrom);
                }}
                aria-label="Inverti stazioni"
              >
                <ArrowLeftRight size={16} />
              </button>

              <select
                value={trainTo}
                onChange={(e) => setTrainTo(e.target.value as StationId)}
                aria-label="Stazione arrivo"
              >
                {Object.entries(STATION_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    A: {label}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {loading ? (
            <div className="loading-card">
              <RefreshCw size={20} className="spinning" />
              <span>Caricamento treni Viaggiatreno…</span>
            </div>
          ) : (
            <div className="simple-list">
              {(standaloneTrains?.trains ?? []).map((t: TrainDeparture) => (
                <div
                  key={t.id}
                  className={`simple-row ${t.status === 'cancelled' ? 'cancelled' : ''}`}
                >
                  <div className="simple-time">
                    <strong>{t.departureTime}</strong>
                    <span>→ {t.estimatedArrivalTime}</span>
                  </div>
                  <div className="simple-info">
                    <div className="simple-top">
                      <strong>
                        {t.lineBadge} {t.trainNumber}
                      </strong>
                      <span>Dir. {t.destination}</span>
                    </div>
                    <div className="simple-sub">
                      <span
                        className={`chip ${
                          t.status === 'cancelled'
                            ? 'danger'
                            : t.delayMinutes > 1
                              ? 'warn'
                              : 'ok'
                        }`}
                      >
                        {t.statusLabel}
                      </span>
                      {t.platform && (
                        <span className="bin-pill">Bin. {t.platform}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {(standaloneTrains?.trains ?? []).length === 0 && (
                <div className="loading-card">
                  <span>Nessun treno diretto trovato in questa fascia oraria.</span>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {mainTab === 'buses' && (
        <>
          <section className="card">
            <div className="dir-row">
              <button
                type="button"
                className={`dir-pill ${busSubTab === 'live' ? 'active' : ''}`}
                onClick={() => setBusSubTab('live')}
              >
                <Radio size={14} /> Live Cotral (2h)
              </button>
              <button
                type="button"
                className={`dir-pill ${busSubTab === 'schedule' ? 'active' : ''}`}
                onClick={() => setBusSubTab('schedule')}
              >
                <CalendarClock size={14} /> Programma Cotral & 515
              </button>
            </div>

            {busSubTab === 'live' ? (
              <select
                value={corridor}
                onChange={(e) => setCorridor(e.target.value as CotralCorridorId)}
                aria-label="Corridoio Cotral"
              >
                {Object.entries(CORRIDOR_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            ) : (
              <>
                <select
                  value={scheduleTarget}
                  onChange={(e) => {
                    setScheduleTarget(e.target.value as typeof scheduleTarget);
                    setHourFilter('ALL');
                  }}
                  aria-label="Linea programma orari"
                >
                  {Object.entries(CORRIDOR_LABELS).map(([id, label]) => (
                    <option key={id} value={id}>
                      Cotral · {label}
                    </option>
                  ))}
                  <option value="atac515_to_anagnina">
                    ATAC 515 · Kennedy/Ciampino FS → Anagnina MA
                  </option>
                  <option value="atac515_to_ciampino">
                    ATAC 515 · Anagnina MA → Kennedy/Ciampino FS
                  </option>
                </select>

                <div className="day-row">
                  {(
                    [
                      { id: 'feriale', label: 'Lun–Ven' },
                      { id: 'ridotto', label: 'Ridotto' },
                      { id: 'sabato', label: 'Sabato' },
                      { id: 'festivo', label: 'Festivi' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      className={`mini-pill ${dayMode === d.id ? 'active' : ''}`}
                      onClick={() => setDayMode(d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>

          {busSubTab === 'live' ? (
            loading ? (
              <div className="loading-card">
                <RefreshCw size={20} className="spinning" />
                <span>Caricamento passaggi live Cotral…</span>
              </div>
            ) : (
              <div className="simple-list">
                {(standaloneBuses?.buses ?? [])
                  .filter((b: BusDeparture) => b.isDirectRoute)
                  .map((b: BusDeparture) => {
                    const dep = b.estimatedTime ?? b.scheduledTime;
                    const sKey = makeBusSuppressKey(corridor, dep);
                    const isSuppressed = suppressedKeys.has(sKey);
                    return (
                    <button
                      key={b.id}
                      type="button"
                      className={`simple-row clickable ${isSuppressed ? 'cancelled' : ''}`}
                      onClick={() =>
                        setSelectedRide({
                          rideId: b.rideId,
                          isLive: b.isLive,
                          title: b.busNumber
                            ? `Cotral n. ${b.busNumber} (${dep})`
                            : `Corsa Cotral (${dep})`,
                          suppressKey: sKey,
                        })
                      }
                    >
                      <div className="simple-time">
                        {b.estimatedTime && b.estimatedTime !== b.scheduledTime && (
                          <s className="strike-time">{b.scheduledTime}</s>
                        )}
                        <strong>{dep}</strong>
                        {b.arrivalTime && <span>→ {b.arrivalTime}</span>}
                      </div>
                      <div className="simple-info">
                        <div className="simple-top">
                          <strong>
                            {b.busNumber ? `Bus ${b.busNumber}` : 'Programmato'}
                          </strong>
                          <span>Dir. {b.destination}</span>
                        </div>
                        {b.origin && (
                          <span className="origin-badge">Da {b.origin}</span>
                        )}
                        <div className="simple-sub">
                          {isSuppressed ? (
                            <span className="chip danger">Segnalato soppresso</span>
                          ) : (
                            <span
                              className={`chip ${
                                b.status === 'delayed'
                                  ? 'warn'
                                  : b.status === 'on-time'
                                    ? 'ok'
                                    : 'sched'
                              }`}
                            >
                              {b.liveStatusText}
                            </span>
                          )}
                          {b.crowding && !isSuppressed && (
                            <span className="muted-txt">{b.crowding}</span>
                          )}
                        </div>
                      </div>
                    </button>
                    );
                  })}
              </div>
            )
          ) : (
            <>
              <div className="hour-strip">
                <button
                  type="button"
                  className={`hour-chip ${hourFilter === 'ALL' ? 'active' : ''}`}
                  onClick={() => setHourFilter('ALL')}
                >
                  Tutte ({scheduleRows.length})
                </button>
                {scheduleHours.map((hr) => (
                  <button
                    key={hr}
                    type="button"
                    className={`hour-chip ${hourFilter === hr ? 'active' : ''}`}
                    onClick={() => setHourFilter(hr)}
                  >
                    {hr}:00
                  </button>
                ))}
              </div>

              <div className="simple-list">
                {filteredScheduleRows.map((r, idx) => (
                  <div
                    key={`${r.dep}-${r.arr}-${idx}`}
                    className={`schedule-row ${r.dep < nowHHMM ? 'past' : ''}`}
                  >
                    <div className="sched-times">
                      <strong>{r.dep}</strong>
                      <span className="sched-arrow">→</span>
                      <span className="sched-arr">{r.arr}</span>
                    </div>
                    <div className="sched-meta">
                      {r.origin && (
                        <span className="origin-badge">Da {r.origin}</span>
                      )}
                      <span className="sched-dest">Dir. {r.dest}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      <footer className="app-footer">
        <a
          className="cotral-link"
          href="https://cotralspa.it/bus-in-tempo-reale/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={14} />
          <span>Apri Bus in tempo reale · Cotral</span>
        </a>
      </footer>

      {selectedRide && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedRide(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="plan-badge">{selectedRide.title}</span>
                <h3>{timeline?.routeLabel || 'Timeline corsa'}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedRide(null)}
              >
                <X size={18} />
              </button>
            </div>

            {timelineLoading ? (
              <div className="loading-card">
                <RefreshCw size={18} className="spinning" />
                <span>Caricamento ultimo passaggio…</span>
              </div>
            ) : timelineError ? (
              <p className="muted-txt">{timelineError}</p>
            ) : timeline ? (
              <>
                {timeline.lastPassedStop ? (
                  <div className="last-seen-box">
                    <div className="last-seen-title">
                      <Navigation size={14} />
                      <span>Ultimo passaggio rilevato</span>
                    </div>
                    <strong>{timeline.lastPassedStop.name}</strong>
                    <span>
                      {timeline.lastPassedStop.statusText}
                      {timeline.nextStop
                        ? ` · Prossima: ${timeline.nextStop.name}`
                        : ''}
                    </span>
                  </div>
                ) : (
                  <div className="last-seen-box pending">
                    <div className="last-seen-title">
                      <Clock size={14} />
                      <span>Corsa non ancora rilevata o in partenza</span>
                    </div>
                  </div>
                )}

                <div className="timeline-scroll">
                  {timeline.stops.map((s, idx) => (
                    <div
                      key={`${s.name}-${idx}`}
                      className={`tl-item ${s.passed ? 'passed' : 'upcoming'}`}
                    >
                      <div className="tl-track">
                        <span className="tl-dot" />
                        {idx < timeline.stops.length - 1 && <span className="tl-line" />}
                      </div>
                      <div className="tl-body">
                        <div className="tl-top">
                          <span className="tl-name">{s.name}</span>
                          <span className="tl-sched">{s.scheduledTime}</span>
                        </div>
                        <span className="tl-status">{s.statusText}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}

            {selectedRide.suppressKey && (
              <button
                type="button"
                className={`suppress-btn ${
                  suppressedKeys.has(selectedRide.suppressKey) ? 'active' : ''
                }`}
                onClick={() => {
                  const next = toggleSuppressedBusKey(selectedRide.suppressKey!);
                  setSuppressedKeys(next);
                  setSelectedRide(null);
                }}
              >
                <AlertTriangle size={15} />
                <span>
                  {suppressedKeys.has(selectedRide.suppressKey)
                    ? 'Ripristina corsa nei piani di oggi'
                    : 'Segnala corsa soppressa oggi (escludi dai piani)'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
