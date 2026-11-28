import React, { useState } from 'react';
import {
  Mic,
  CloudRain,
  Compass,
  CheckCircle2,
  AlertTriangle,
  FileText,
  ShieldCheck,
  Server,
  Layers,
  ExternalLink,
  Github,
  Radio,
  Sliders,
  ChevronRight,
  BookOpen,
  Wheat
} from 'lucide-react';

interface SampleSpeechQuery {
  id: string;
  dialect: string;
  dialectCode: string;
  rawDevanagari: string;
  englishPhonetic: string;
  normalizedQuery: string;
  elevation: string;
  zone: string;
  weather: string;
  domain: 'Water' | 'Agriculture' | 'Ecology';
  directAnswer: string;
  sourceCitation: string;
  quadrantEvidence: {
    supporting: string;
    conflicting: string;
    contextual: string;
    unknowns: string;
  };
}

const SAMPLE_QUERIES: SampleSpeechQuery[] = [
  {
    id: 'naula-decline',
    dialect: 'Garhwali',
    dialectCode: 'gbm',
    rawDevanagari: 'म्यर गौं म पाणी नि च, नौला सुखण बैठिगे',
    englishPhonetic: 'myaar gaun ma paani ni cha, naula sukhan baithige',
    normalizedQuery: 'मेरे गाँव में पानी नहीं है, पारंपरिक नौला सूखने लगा है',
    elevation: '1,640m AMSL',
    zone: 'Mid-Hills Mountain Catchment',
    weather: '14.8°C · 72h Rain: 12% · Soil Moisture Low',
    domain: 'Water',
    directAnswer: 'The observation is consistent with documented spring decline across Western Himalayan catchments. Avoid deep borewells which risk draining fracture aquifers; inspect upper slope recharge zones for oak vegetation loss and clear stone silt channels before monsoon onset.',
    sourceCitation: 'GB Pant National Institute of Himalayan Environment · Report CLM-WATER-01 (2021)',
    quadrantEvidence: {
      supporting: 'Over 50% of monitored Himalayan mountain springs show reduced seasonal discharge (Valdiya & Bartarya 1991; NITI Aayog 2018).',
      conflicting: 'Deep borewells drilled in fractured quartzite provide temporary high yield but cause rapid irreversible drying of adjacent shallow springs.',
      contextual: 'Pre-monsoon rainfall deficit of 28% recorded across Uttarakhand mid-hills (IMD Regional Weather Feed 2023).',
      unknowns: 'Local catchment fracture orientation and recent upstream water diversion rates require on-site hydrological confirmation.'
    }
  },
  {
    id: 'barahnaja-sowing',
    dialect: 'Kumaoni',
    dialectCode: 'kfy',
    rawDevanagari: 'दाज्यू नौला को पाणी कम छ, कसिके बारहानाजा बोनो?',
    englishPhonetic: 'daajyu naula ko paani kam cha, kasike barahnaja bono?',
    normalizedQuery: 'भैया नौला का पानी कम है, बारहानाजा की बुवाई कैसे करें?',
    elevation: '1,320m AMSL',
    zone: 'Sub-Himalayan Terraced Slope',
    weather: '18.4°C · 72h Rain: 35% · Humidity 52%',
    domain: 'Agriculture',
    directAnswer: 'Traditional Barahnaja mixed-cropping (combining finger millet, rajma, mandua, and buckwheat) provides high resilience during rain deficits. Delay single-crop rice sowing; stagger legume intercropping along terraced bunds to trap moisture.',
    sourceCitation: 'ICAR-VPKAS & Negi & Joshi (2002) · Traditional Hill Agroecosystems',
    quadrantEvidence: {
      supporting: 'Twelve-crop polyculture retains 40% higher soil organic moisture and mitigates pest cycles compared to monoculture cash crops.',
      conflicting: 'Hybrid high-yielding wheat strains produce higher biomass only if synthetic irrigation is guaranteed; fail completely under 14-day dry spells.',
      contextual: 'Delayed monsoon progression forecast: 10-day dry interval expected before main monsoon surge.',
      unknowns: 'Micro-climate frost dates for North-facing slopes above 1,500m not fully covered in valley station data.'
    }
  },
  {
    id: 'oak-forest-phenology',
    dialect: 'Pahari Hindi',
    dialectCode: 'hi',
    rawDevanagari: 'बांज और बुरांश के जंगल में इस साल फूल जल्दी क्यों खिले?',
    englishPhonetic: 'baanj aur buransh ke jungle mein is saal phool jaldi kyon khile?',
    normalizedQuery: 'बांज (Banj Oak) और बुरांश (Rhododendron) के जंगल में इस साल फूल समय से पहले क्यों खिले?',
    elevation: '2,150m AMSL',
    zone: 'High Mountain Temperate Forest',
    weather: '9.2°C · 72h Rain: 4% · Clear Sky',
    domain: 'Ecology',
    directAnswer: 'Early flowering of Rhododendron arboreum (Buransh) is an established ecological bio-indicator of winter temperature anomalies. Himalayan oak (Quercus leucotrichophora) sponge roots maintain perennial springs; protect upper canopy from deforestation to preserve summer naula recharge.',
    sourceCitation: 'Rawat & Singh (1988) · Structure and Function of Central Himalayan Oak Forests',
    quadrantEvidence: {
      supporting: 'Phenological shifts correlate with 1.4°C mean winter warming across Uttarakhand temperate belts over the past decade.',
      conflicting: 'Pine plantation expansion provides quick timber revenue but dries humus groundcover and increases forest fire vulnerability 5-fold.',
      contextual: 'Winter snowpack depth at 2,000m+ remained 30% below historical 30-year average.',
      unknowns: 'Long-term pollinator population dynamics in fragmented forest patches remain unmonitored.'
    }
  },
  {
    id: 'phonetic-asr-recovery',
    dialect: 'ASR Phonetic English',
    dialectCode: 'en-G2P',
    rawDevanagari: 'बट क्रॉप शुड आई सो इन टेरेस फील्ड',
    englishPhonetic: 'bat krop shud aai so in teres feeld',
    normalizedQuery: 'what crop should i sow in terraced hillside field (Winter Rabi cycle)',
    elevation: '1,550m AMSL',
    zone: 'Mid-Hills Rainfed Terraces',
    weather: '15.1°C · 72h Rain: 20% · Sowing Window Active',
    domain: 'Agriculture',
    directAnswer: 'Decoded phonetic speech input cleanly. For mid-hill rainfed terraces in November-December, initiate sowing of winter barley (Jau), mountain peas (Matar), and garlic on contoured terraces. Avoid hybrid rice which requires submerged standing water.',
    sourceCitation: 'GB Pant University of Agriculture & Technology Extension Bulletin 2024',
    quadrantEvidence: {
      supporting: 'Winter barley and local lentil varieties (Masoor) establish root networks efficiently on residual monsoon moisture.',
      conflicting: 'Commercial hybrid rice requires 1,200mm standing water; causes 80% loss when sowed without valley canal irrigation.',
      contextual: 'Winter precipitation probability remains below 25mm until late December Western Disturbances arrive.',
      unknowns: 'Micronutrient zinc levels vary substantially between acidic red forest soils and limestone valley soils.'
    }
  }
];

export const VivekaDualSystemVisual: React.FC = () => {
  const [activeSystem, setActiveSystem] = useState<'kisan' | 'shodh'>('kisan');
  const [selectedQueryIndex, setSelectedQueryIndex] = useState<number>(0);
  const [isSimulatingVoice, setIsSimulatingVoice] = useState<boolean>(false);
  const [activeQuadrant, setActiveQuadrant] = useState<'supporting' | 'conflicting' | 'contextual' | 'unknowns'>('supporting');

  const query = SAMPLE_QUERIES[selectedQueryIndex];

  const handleSimulateVoice = (idx: number) => {
    setSelectedQueryIndex(idx);
    setIsSimulatingVoice(true);
    setTimeout(() => {
      setIsSimulatingVoice(false);
    }, 1200);
  };

  return (
    <div className="bg-surface-elevated/70 border border-line rounded-xl overflow-hidden font-mono text-xs select-none shadow-xl transition-all">
      {/* Top Banner: Dual Architecture Subsystem Switcher */}
      <div className="bg-surface-deep/90 border-b border-line p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" />
          <span className="text-content-primary font-bold tracking-wider uppercase text-xs sm:text-sm">
            VIVEKA SYSTEM INTERACTIVE ENGINE
          </span>
          <span className="px-2 py-0.5 rounded bg-cyan/10 border border-cyan/30 text-cyan text-[10px] font-semibold hidden md:inline">
            LIVE DUAL FRONTEND
          </span>
        </div>

        {/* System Tabs Switcher */}
        <div className="flex items-center gap-1.5 bg-surface p-1 rounded-lg border border-line">
          <button
            onClick={() => setActiveSystem('kisan')}
            className={`px-3 py-1.5 rounded text-[11px] font-bold tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSystem === 'kisan'
                ? 'bg-cyan text-surface-deep shadow-md'
                : 'text-content-secondary hover:text-content-primary'
            }`}
          >
            <Wheat size={13} />
            <span>KISAN APP (PWA & SPEECH)</span>
          </button>

          <button
            onClick={() => setActiveSystem('shodh')}
            className={`px-3 py-1.5 rounded text-[11px] font-bold tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSystem === 'shodh'
                ? 'bg-cyan text-surface-deep shadow-md'
                : 'text-content-secondary hover:text-content-primary'
            }`}
          >
            <BookOpen size={13} />
            <span>SHODH PORTAL (RESEARCH)</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Screen */}
      <div className="p-5 sm:p-7 space-y-6">
        {activeSystem === 'kisan' ? (
          /* ══════════════════════════════════════════════
             SUBSYSTEM 1: KISAN MOBILE PWA & SPEECH ENGINE
             ══════════════════════════════════════════════ */
          <div className="space-y-6">
            {/* Context & Description Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-line text-content-secondary">
              <div className="space-y-1">
                <div className="text-cyan font-bold text-[11px] flex items-center gap-2">
                  <Radio size={14} className="animate-pulse text-cyan" />
                  <span>OFFLINE-READY PWA · HIMALAYAN DIALECT SPEECH ENGINE & DEM ELEVATION</span>
                </div>
                <p className="font-sans text-xs text-content-secondary max-w-2xl leading-relaxed">
                  Tailored for terraced fields with Web Speech audio intake, automatic Pahari LID classification (Garhwali, Kumaoni, Hindi), G2P phonetic error recovery, and 1-tap PWA offline service worker caching.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto shrink-0 font-mono text-[10px]">
                <span className="px-2.5 py-1 rounded bg-surface border border-line text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 size={11} />
                  <span>PWA CACHE: ACTIVE</span>
                </span>
                <span className="px-2.5 py-1 rounded bg-surface border border-line text-cyan font-bold flex items-center gap-1">
                  <Compass size={11} />
                  <span>GPS ELEVATION LINKED</span>
                </span>
              </div>
            </div>

            {/* Spoken Query Selector Chips */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-content-muted">
                <span>SELECT DIALECT SPEECH OBSERVATION TO SIMULATE:</span>
                <span className="text-cyan">Click any phrase to simulate voice intake</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {SAMPLE_QUERIES.map((q, idx) => {
                  const isSelected = selectedQueryIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => handleSimulateVoice(idx)}
                      className={`p-3 rounded-lg border text-left transition-all relative cursor-pointer group ${
                        isSelected
                          ? 'bg-surface border-cyan shadow-sm text-content-primary'
                          : 'bg-surface/50 border-line text-content-secondary hover:border-line-hover hover:text-content-primary'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan" />
                      )}
                      <div className="flex items-center justify-between text-[10px] text-content-muted mb-1.5">
                        <span className="font-bold text-cyan">{q.dialect} ({q.dialectCode})</span>
                        <Mic size={12} className={isSelected && isSimulatingVoice ? 'text-cyan animate-bounce' : 'text-content-muted group-hover:text-cyan'} />
                      </div>
                      <div className="font-sans font-medium text-xs text-content-primary line-clamp-1">
                        "{q.rawDevanagari}"
                      </div>
                      <div className="text-[10px] text-content-muted truncate mt-1">
                        {q.zone}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real-time Voice Processing & Telemetry Pipeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left Column: Voice Normalization & LID Classifier */}
              <div className="lg:col-span-6 bg-surface/90 border border-line rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-line pb-2.5 text-[11px]">
                  <span className="font-bold text-content-primary flex items-center gap-1.5">
                    <Mic size={13} className="text-cyan" />
                    <span>SPEECH-TO-TEXT & DIALECT ADAPTER (G2P)</span>
                  </span>
                  <span className="text-[10px] text-cyan bg-cyan/10 px-2 py-0.5 rounded">
                    LID: {query.dialectCode}
                  </span>
                </div>

                {/* Animated Waveform Simulation */}
                <div className="p-3 bg-surface-deep rounded border border-line/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 h-6">
                    {[40, 75, 95, 60, 85, 30, 90, 65, 45, 80, 50, 70].map((h, i) => (
                      <div
                        key={i}
                        className={`w-1 rounded-full transition-all duration-200 ${
                          isSimulatingVoice ? 'bg-cyan animate-pulse' : 'bg-line-hover'
                        }`}
                        style={{ height: `${isSimulatingVoice ? Math.min(100, h * 1.2) : h * 0.4}%` }}
                      />
                    ))}
                  </div>
                  <div className="text-[10px] text-content-muted font-sans text-right">
                    {isSimulatingVoice ? 'Transcribing regional audio...' : 'Web Speech stream captured & normalized'}
                  </div>
                </div>

                <div className="space-y-2 text-[11px]">
                  <div>
                    <span className="text-content-muted text-[10px] uppercase block">Raw Spoken Input:</span>
                    <span className="text-content-primary font-sans font-medium text-xs">"{query.rawDevanagari}"</span>
                    <span className="text-[10px] text-content-muted block italic">Phonetic: {query.englishPhonetic}</span>
                  </div>

                  <div className="pt-2 border-t border-line/60">
                    <span className="text-content-muted text-[10px] uppercase block">Normalized Query (dialect_adapter.py):</span>
                    <span className="text-cyan font-sans font-medium text-xs">"{query.normalizedQuery}"</span>
                  </div>
                </div>

                {/* DEM Elevation & Live Open-Meteo Weather Strip */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-line/60 text-[10px]">
                  <div className="p-2.5 bg-surface-deep rounded border border-line/60 space-y-1">
                    <div className="text-content-muted uppercase flex items-center gap-1">
                      <Compass size={11} className="text-cyan" />
                      <span>DEM Elevation</span>
                    </div>
                    <div className="font-bold text-content-primary text-xs">{query.elevation}</div>
                    <div className="text-content-muted truncate">{query.zone}</div>
                  </div>

                  <div className="p-2.5 bg-surface-deep rounded border border-line/60 space-y-1">
                    <div className="text-content-muted uppercase flex items-center gap-1">
                      <CloudRain size={11} className="text-cyan" />
                      <span>Open-Meteo 72h</span>
                    </div>
                    <div className="font-bold text-content-primary text-xs">{query.weather.split('·')[0]}</div>
                    <div className="text-content-muted truncate">{query.weather.split('·')[1]}</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Option B Direct Plain-Language Answer Card */}
              <div className="lg:col-span-6 bg-surface/90 border border-line rounded-lg p-4 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-line pb-2.5 text-[11px]">
                    <span className="font-bold text-content-primary flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      <span>OPTION B DIRECT ANSWER (PLAIN LANGUAGE FIRST)</span>
                    </span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-2 py-0.5 rounded">
                      GROUNDED ADVISORY
                    </span>
                  </div>

                  {/* Recommendation Body */}
                  <div className="p-4 bg-surface-deep rounded-lg border border-line/80 space-y-2">
                    <div className="text-[10px] text-cyan font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Wheat size={12} />
                      <span>Field Recommendation ({query.domain} Domain)</span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-content-primary leading-relaxed">
                      {query.directAnswer}
                    </p>
                  </div>

                  {/* Source Provenance Link */}
                  <div className="p-3 bg-surface-elevated rounded border border-line text-[11px] space-y-1 font-mono">
                    <span className="text-content-muted text-[10px] uppercase block">Grounded Evidence Source:</span>
                    <div className="text-content-secondary font-medium flex items-center gap-1.5">
                      <FileText size={12} className="text-cyan shrink-0" />
                      <span className="truncate">{query.sourceCitation}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Controls & Accessibility Badges */}
                <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-[10px] text-content-muted">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-surface border border-line rounded text-content-secondary">
                      Aa+ High-Contrast
                    </span>
                    <span className="px-2 py-0.5 bg-surface border border-line rounded text-content-secondary">
                      Speech: 0.85x Pace
                    </span>
                  </div>
                  <span className="text-cyan font-semibold">
                    human_review_required: true
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════
             SUBSYSTEM 2: SHODH RESEARCH MONOGRAPH PORTAL
             ══════════════════════════════════════════════ */
          <div className="space-y-6">
            {/* Context & Description Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-line text-content-secondary">
              <div className="space-y-1">
                <div className="text-cyan font-bold text-[11px] flex items-center gap-2">
                  <Layers size={14} className="text-cyan" />
                  <span>4-QUADRANT EPISTEMIC EVIDENCE RETRIEVAL · CLOUD SUPABASE POSTGRESQL</span>
                </div>
                <p className="font-sans text-xs text-content-secondary max-w-2xl leading-relaxed">
                  Every query is mapped across 4 evidence quadrants—Supporting, Conflicting, Contextual, and Unknowns—backed by 21 scientific sources and evaluated by Panchayat field custodians.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto shrink-0 font-mono text-[10px]">
                <span className="px-2.5 py-1 rounded bg-surface border border-line text-cyan font-bold flex items-center gap-1">
                  <Server size={11} />
                  <span>SUPABASE POSTGRESQL</span>
                </span>
                <span className="px-2.5 py-1 rounded bg-surface border border-line text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck size={11} />
                  <span>FPIC COMPLIANCE: 94.8%</span>
                </span>
              </div>
            </div>

            {/* 4-Quadrant Epistemic Evidence Sorter Board */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-content-muted">
                <span>EPISTEMIC EVIDENCE SORTING FOR: <strong className="text-content-primary">"{query.rawDevanagari}"</strong></span>
                <span className="text-cyan">Click quadrant to inspect findings</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {(
                  [
                    { id: 'supporting', label: 'SUPPORTING EVIDENCE', icon: <CheckCircle2 size={13} className="text-emerald-400" />, border: 'border-emerald-500/40', count: '14 Studies' },
                    { id: 'conflicting', label: 'CONFLICTING EVIDENCE', icon: <AlertTriangle size={13} className="text-amber-400" />, border: 'border-amber-500/40', count: '3 Trade-offs' },
                    { id: 'contextual', label: 'CONTEXTUAL CLIMATE', icon: <CloudRain size={13} className="text-cyan" />, border: 'border-cyan/40', count: 'Live IMD Feeds' },
                    { id: 'unknowns', label: 'UNKNOWNS & LIMITS', icon: <Sliders size={13} className="text-purple-400" />, border: 'border-purple-500/40', count: 'Strict Boundaries' },
                  ] as const
                ).map((quad) => {
                  const isActive = activeQuadrant === quad.id;
                  return (
                    <button
                      key={quad.id}
                      onClick={() => setActiveQuadrant(quad.id)}
                      className={`p-3 rounded-lg border text-left transition-all relative cursor-pointer ${
                        isActive
                          ? `bg-surface ${quad.border} text-content-primary shadow-sm`
                          : 'bg-surface/50 border-line text-content-secondary hover:border-line-hover'
                      }`}
                    >
                      {isActive && (
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan" />
                      )}
                      <div className="flex items-center justify-between mb-1.5">
                        {quad.icon}
                        <span className="text-[9px] text-content-muted">{quad.count}</span>
                      </div>
                      <div className="text-[10px] font-bold tracking-tight uppercase truncate">
                        {quad.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quadrant Detail Panel */}
              <div className="p-4 bg-surface rounded-lg border border-line space-y-2">
                <div className="text-[10px] text-cyan font-bold uppercase flex items-center justify-between">
                  <span>Active Epistemic Quadrant: {activeQuadrant.toUpperCase()}</span>
                  <span className="text-content-muted font-normal text-[10px]">Ranked SQL Keyword Retrieval (&lt; 45ms)</span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-content-primary leading-relaxed">
                  {query.quadrantEvidence[activeQuadrant]}
                </p>
              </div>
            </div>

            {/* 5-Stage System Flow Visualizer */}
            <div className="space-y-2 pt-2 border-t border-line">
              <div className="text-[11px] text-content-muted uppercase">
                5-STAGE DECISION INTELLIGENCE ARCHITECTURE PIPELINE
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {[
                  { step: '01', name: 'VERNACULAR INTAKE', desc: 'Web Speech API + Pahari LID Classifier' },
                  { step: '02', name: 'DOMAIN SCOPING', desc: 'Water · Agriculture · Ecology Isolation' },
                  { step: '03', name: '4-BUCKET SEARCH', desc: 'Ranked SQL LIKE on 58 Curated Records' },
                  { step: '04', name: 'STRICT PROMPT', desc: 'No Hallucinations · Zero Outside Inventions' },
                  { step: '05', name: 'MULTI-LLM ARBITER', desc: 'Groq LLaMA -> Gemini -> OpenRouter Failover' },
                ].map((st, i) => (
                  <div key={st.step} className="p-3 bg-surface rounded border border-line space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-cyan font-bold">
                      <span>STAGE {st.step}</span>
                      {i < 4 && <ChevronRight size={11} className="text-content-faint hidden md:inline" />}
                    </div>
                    <div className="font-bold text-content-primary text-xs truncate">{st.name}</div>
                    <div className="text-[9px] text-content-muted leading-tight">{st.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-line font-mono text-[10px]">
              <div className="p-3 bg-surface-deep rounded border border-line space-y-0.5">
                <div className="text-content-muted uppercase">Curated Records</div>
                <div className="text-sm font-bold text-content-primary">58 Verified</div>
              </div>
              <div className="p-3 bg-surface-deep rounded border border-line space-y-0.5">
                <div className="text-content-muted uppercase">Peer-Reviewed Papers</div>
                <div className="text-sm font-bold text-content-primary">21 Sources</div>
              </div>
              <div className="p-3 bg-surface-deep rounded border border-line space-y-0.5">
                <div className="text-content-muted uppercase">Verification Rate</div>
                <div className="text-sm font-bold text-emerald-400">81.1% Corroborated</div>
              </div>
              <div className="p-3 bg-surface-deep rounded border border-line space-y-0.5">
                <div className="text-content-muted uppercase">Test Suite Coverage</div>
                <div className="text-sm font-bold text-cyan">117 Tests Passing</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="bg-surface-deep/95 border-t border-line p-4 px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-content-secondary font-mono">
          <span className="flex items-center gap-1.5">
            <Server size={13} className="text-cyan" />
            <span>Deployed at:</span>
            <a
              href="https://viveka-khaki.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-content-primary hover:text-cyan font-bold underline transition-colors"
            >
              viveka-khaki.vercel.app
            </a>
          </span>
          <span className="hidden sm:inline text-content-faint">|</span>
          <span className="hidden sm:inline text-content-muted">Demonstrated at UPES AI4SDG Conference</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://viveka-khaki.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-cyan hover:bg-cyan-hover text-surface-deep font-bold rounded text-xs transition-colors shadow-sm"
          >
            <span>LAUNCH LIVE SYSTEM</span>
            <ExternalLink size={12} />
          </a>

          <a
            href="https://github.com/tame3723/viveka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface hover:bg-surface-elevated text-content-primary border border-line rounded text-xs transition-colors"
          >
            <Github size={12} />
            <span>SOURCE REPO</span>
          </a>
        </div>
      </div>
    </div>
  );
};
