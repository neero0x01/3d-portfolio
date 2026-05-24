/* Reusable components for the Ahmad portfolio */
const { useRef, useEffect, useState, useMemo } = React;
const { motion, useScroll, useTransform } = window.Motion || window.FramerMotion || {};

/* ------- FadeIn ------- */
function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, as = 'div', className = '', style = {} }) {
  const MotionEl = motion[as] || motion.div;
  return (
    <MotionEl
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionEl>
  );
}

/* ------- Magnet: mouse-following magnetic hover ------- */
function Magnet({ children, padding = 150, strength = 3, className = '', style = {} }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function onMove(e) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const within =
        Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
      if (within) {
        setActive(true);
        setPos({ x: dx / strength, y: dy / strength });
      } else if (active) {
        setActive(false);
        setPos({ x: 0, y: 0 });
      }
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [active, padding, strength]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

/* ------- AnimatedText: per-character scroll reveal ------- */
function AnimatedText({ text, className = '', style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });
  const chars = useMemo(() => text.split(''), [text]);
  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((c, i) => (
        <Char key={i} char={c} progress={scrollYProgress} index={i} total={chars.length} />
      ))}
    </p>
  );
}
function Char({ char, progress, index, total }) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <span style={{ position: 'relative', display: 'inline' }}>
      <span style={{ opacity: 0.18 }}>{char}</span>
      <motion.span
        style={{
          position: 'absolute',
          inset: 0,
          opacity,
        }}
      >
        {char}
      </motion.span>
    </span>
  );
}

/* ------- Buttons ------- */
function ContactButton({ label = 'Contact Me', href = '#contact', className = '' }) {
  return (
    <a
      href={href}
      className={
        'contact-pill inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest transition-[filter] duration-200 ' +
        'px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ' +
        className
      }
    >
      {label}
    </a>
  );
}

function LiveProjectButton({ label = 'Live Project', href = '#', className = '' }) {
  return (
    <a
      href={href}
      className={
        'inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest ' +
        'px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200 ' +
        className
      }
    >
      {label}
    </a>
  );
}

/* ------- Decorative placeholders (original SVG, no third-party assets) ------- */

// Animated isometric "object" — used in About corners and elsewhere
// Each variant has its own hover micro-interaction.
function OrbObject({ variant = 'moon', className = '', style = {} }) {
  if (variant === 'moon') {
    return (
      <div className={'orb orb-moon group cursor-pointer ' + className} style={style}>
        <div className="orb-glow" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(187,204,215,0.6) 0%, rgba(187,204,215,0) 70%)' }} />
        <svg viewBox="0 0 200 200" className="orb-svg">
          <defs>
            <radialGradient id="g-moon" cx="35%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#E9F1F7" />
              <stop offset="55%" stopColor="#8A95A2" />
              <stop offset="100%" stopColor="#1A1D22" />
            </radialGradient>
          </defs>
          <g className="orb-moon-rot" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="78" fill="url(#g-moon)" />
            <circle cx="78" cy="80" r="9" fill="#6b7480" opacity="0.55" />
            <circle cx="120" cy="110" r="6" fill="#6b7480" opacity="0.45" />
            <circle cx="100" cy="135" r="4" fill="#6b7480" opacity="0.45" />
          </g>
          {/* orbiting micro-sphere — only visible on hover */}
          <g className="orb-moon-orbit" style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="14" r="6" fill="#BBCCD7" />
          </g>
        </svg>
      </div>
    );
  }
  if (variant === 'cube') {
    return (
      <div className={'orb orb-cube group cursor-pointer ' + className} style={style}>
        <div className="orb-glow" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(118,33,176,0.55) 0%, rgba(118,33,176,0) 70%)' }} />
        <svg viewBox="0 0 200 200" className="orb-svg">
          <defs>
            <linearGradient id="g-cube-a" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#BBCCD7" />
              <stop offset="100%" stopColor="#5b6470" />
            </linearGradient>
            <linearGradient id="g-cube-b" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#7621B0" />
              <stop offset="100%" stopColor="#18011F" />
            </linearGradient>
            <linearGradient id="g-cube-c" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#BE4C00" />
              <stop offset="100%" stopColor="#5a2400" />
            </linearGradient>
          </defs>
          {/* top face — lifts on hover */}
          <polygon className="orb-cube-top" points="100,30 165,65 100,100 35,65" fill="url(#g-cube-a)" />
          {/* right face — slides */}
          <polygon className="orb-cube-right" points="100,100 165,65 165,135 100,170" fill="url(#g-cube-b)" />
          {/* left face — slides */}
          <polygon className="orb-cube-left" points="100,100 35,65 35,135 100,170" fill="url(#g-cube-c)" />
        </svg>
      </div>
    );
  }
  if (variant === 'torus') {
    return (
      <div className={'orb orb-torus group cursor-pointer ' + className} style={style}>
        <div className="orb-glow" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(182,0,168,0.55) 0%, rgba(182,0,168,0) 70%)' }} />
        <svg viewBox="0 0 200 200" className="orb-svg">
          <defs>
            <linearGradient id="g-tor" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#B600A8" />
              <stop offset="100%" stopColor="#18011F" />
            </linearGradient>
          </defs>
          <g className="orb-torus-spin" style={{ transformOrigin: '100px 100px' }}>
            <ellipse cx="100" cy="100" rx="72" ry="34" fill="none" stroke="url(#g-tor)" strokeWidth="22" />
            <ellipse cx="100" cy="100" rx="72" ry="34" fill="none" stroke="#D7E2EA" strokeWidth="1.5" opacity="0.4" />
            {/* dashed inner highlight, revealed on hover */}
            <ellipse className="orb-torus-dash" cx="100" cy="100" rx="60" ry="22" fill="none" stroke="#D7E2EA" strokeWidth="1.2" strokeDasharray="4 6" opacity="0" />
          </g>
        </svg>
      </div>
    );
  }
  // sphere stack — both bubbles separate apart on hover
  return (
    <div className={'orb orb-spheres group cursor-pointer ' + className} style={style}>
      <div className="orb-glow" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(190,76,0,0.55) 0%, rgba(190,76,0,0) 70%)' }} />
      <svg viewBox="0 0 200 200" className="orb-svg">
        <defs>
          <radialGradient id="g-s1" cx="35%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#F2C29B" />
            <stop offset="60%" stopColor="#BE4C00" />
            <stop offset="100%" stopColor="#3a1500" />
          </radialGradient>
          <radialGradient id="g-s2" cx="35%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#E0CFEA" />
            <stop offset="60%" stopColor="#7621B0" />
            <stop offset="100%" stopColor="#18011F" />
          </radialGradient>
        </defs>
        <circle className="orb-sphere-a" cx="80" cy="135" r="45" fill="url(#g-s1)" style={{ transformOrigin: '80px 135px' }} />
        <circle className="orb-sphere-b" cx="125" cy="80" r="55" fill="url(#g-s2)" style={{ transformOrigin: '125px 80px' }} />
      </svg>
    </div>
  );
}

// Image placeholder: ratioed, striped, with monospace label
function MediaPlaceholder({ label = 'image', tone = 'dark', className = '', style = {}, accent = '#7621B0' }) {
  const bg = tone === 'light' ? '#EFEFEF' : '#161616';
  const fg = tone === 'light' ? '#0C0C0C' : '#D7E2EA';
  const stripe = tone === 'light' ? 'stripes-dark' : 'stripes';
  return (
    <div
      className={'relative overflow-hidden ' + stripe + ' ' + className}
      style={{ background: bg, color: fg, ...style }}
    >
      {/* corner ticks */}
      <span className="absolute top-3 left-3 mono text-[10px] tracking-widest opacity-60">{label}</span>
      <span className="absolute top-3 right-3 mono text-[10px] tracking-widest opacity-40">PLACEHOLDER</span>
      <span className="absolute bottom-3 left-3 mono text-[10px] tracking-widest opacity-40">// drop visual</span>
      {/* glow accent */}
      <div
        className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-50"
        style={{ background: accent }}
      />
      {/* center mark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 opacity-70" style={{ borderColor: fg }} />
      </div>
    </div>
  );
}

/* ------- Project visual: dashboard / app screen mock — original artwork ------- */
function ProjectMock({ kind = 'dashboard', accent = '#7621B0', label = 'project', className = '', style = {} }) {
  return (
    <div
      className={'relative overflow-hidden bg-[#101115] border border-white/5 ' + className}
      style={style}
    >
      {/* radial accent */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-50" style={{ background: accent }} />

      {kind === 'dashboard' && <DashboardMock accent={accent} />}
      {kind === 'mobile' && <MobileMock accent={accent} />}
      {kind === 'graph' && <GraphMock accent={accent} />}
      {kind === 'code' && <CodeMock accent={accent} />}
      {kind === 'shield' && <ShieldMock accent={accent} />}
      {kind === 'chain' && <ChainMock accent={accent} />}

      <span className="absolute bottom-3 left-4 mono text-[10px] tracking-widest text-white/40 uppercase">{label}</span>
    </div>
  );
}

function DashboardMock({ accent }) {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      {/* sidebar */}
      <rect x="0" y="0" width="120" height="400" fill="#0B0C10" />
      <rect x="18" y="22" width="84" height="10" rx="2" fill="#D7E2EA" opacity="0.85" />
      {[60, 92, 124, 156, 188, 220].map((y, i) => (
        <g key={i}>
          <rect x="18" y={y} width="14" height="14" rx="3" fill={i === 0 ? accent : '#23262E'} />
          <rect x="40" y={y + 3} width={60 - (i % 3) * 8} height="8" rx="2" fill="#3A3F49" />
        </g>
      ))}
      {/* main */}
      <rect x="140" y="22" width="180" height="14" rx="3" fill="#D7E2EA" />
      <rect x="140" y="44" width="120" height="8" rx="2" fill="#3A3F49" />

      {/* stat cards */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${140 + i * 150}, 76)`}>
          <rect width="140" height="74" rx="10" fill="#15171D" stroke="#23262E" />
          <rect x="14" y="14" width="44" height="6" rx="2" fill="#3A3F49" />
          <rect x="14" y="28" width="64" height="14" rx="2" fill="#D7E2EA" />
          <rect x="14" y="52" width="80" height="6" rx="2" fill={accent} opacity="0.7" />
        </g>
      ))}

      {/* chart */}
      <g transform="translate(140, 168)">
        <rect width="440" height="200" rx="12" fill="#15171D" stroke="#23262E" />
        <polyline
          points="20,160 60,140 100,150 140,110 180,128 220,80 260,98 300,60 340,86 380,52 420,68"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
        />
        <polyline
          points="20,170 60,168 100,160 140,148 180,150 220,128 260,140 300,110 340,118 380,96 420,108"
          fill="none"
          stroke="#D7E2EA"
          strokeWidth="2"
          opacity="0.5"
        />
        {/* gridlines */}
        {[40, 80, 120, 160].map((y) => (
          <line key={y} x1="20" y1={y} x2="420" y2={y} stroke="#23262E" />
        ))}
      </g>
    </svg>
  );
}
function MobileMock({ accent }) {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="400" fill="#0B0C10" />
      {/* phone */}
      <g transform="translate(210, 30)">
        <rect width="180" height="340" rx="28" fill="#15171D" stroke="#23262E" strokeWidth="2" />
        <rect x="60" y="14" width="60" height="6" rx="3" fill="#0B0C10" />
        <rect x="18" y="36" width="144" height="24" rx="6" fill="#23262E" />
        {[70, 102, 134, 166, 198].map((y, i) => (
          <g key={i}>
            <rect x="18" y={y} width="144" height="24" rx="6" fill="#15171D" stroke="#23262E" />
            <circle cx="32" cy={y + 12} r="6" fill={accent} opacity={0.4 + i * 0.12} />
            <rect x="46" y={y + 8} width="80" height="4" rx="2" fill="#3A3F49" />
            <rect x="46" y={y + 16} width="50" height="4" rx="2" fill="#23262E" />
          </g>
        ))}
        <rect x="18" y="240" width="144" height="60" rx="10" fill={accent} opacity="0.18" stroke={accent} strokeOpacity="0.5" />
        <rect x="32" y="258" width="60" height="6" rx="2" fill="#D7E2EA" />
        <rect x="32" y="272" width="100" height="4" rx="2" fill="#D7E2EA" opacity="0.6" />
        <rect x="32" y="282" width="80" height="4" rx="2" fill="#D7E2EA" opacity="0.4" />
      </g>
      {/* floating tags */}
      <g transform="translate(40, 80)">
        <rect width="120" height="28" rx="14" fill="#15171D" stroke={accent} strokeOpacity="0.6" />
        <circle cx="16" cy="14" r="5" fill={accent} />
        <rect x="28" y="11" width="74" height="6" rx="2" fill="#D7E2EA" opacity="0.7" />
      </g>
      <g transform="translate(440, 240)">
        <rect width="120" height="28" rx="14" fill="#15171D" stroke="#D7E2EA" strokeOpacity="0.3" />
        <rect x="14" y="11" width="90" height="6" rx="2" fill="#D7E2EA" opacity="0.6" />
      </g>
    </svg>
  );
}
function GraphMock({ accent }) {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="400" fill="#0B0C10" />
      <g transform="translate(40, 40)">
        <rect width="520" height="320" rx="14" fill="#15171D" stroke="#23262E" />
        {/* nodes */}
        {[
          [120, 80, 'svc-auth'],
          [260, 60, 'svc-billing'],
          [400, 100, 'svc-fhir'],
          [180, 180, 'gateway'],
          [340, 200, 'queue'],
          [120, 260, 'db-users'],
          [420, 250, 'db-records'],
          [260, 280, 'audit-log'],
        ].map(([x, y, name], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="22" fill="#0B0C10" stroke={i % 2 ? accent : '#D7E2EA'} strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" fill="#D7E2EA" fontFamily="JetBrains Mono, monospace" fontSize="9">{name}</text>
          </g>
        ))}
        {[
          [120, 80, 180, 180],
          [260, 60, 180, 180],
          [400, 100, 340, 200],
          [180, 180, 340, 200],
          [180, 180, 120, 260],
          [340, 200, 420, 250],
          [340, 200, 260, 280],
          [120, 260, 260, 280],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        ))}
      </g>
    </svg>
  );
}
function CodeMock({ accent }) {
  const lines = [
    { i: '01', t: 'import { Module } from "@nestjs/common";', c: '#9aa7b3' },
    { i: '02', t: 'import { FhirGateway } from "./fhir.gateway";', c: '#9aa7b3' },
    { i: '03', t: '', c: '#9aa7b3' },
    { i: '04', t: '@Module({', c: '#D7E2EA' },
    { i: '05', t: '  providers: [FhirGateway, AuditService],', c: '#D7E2EA' },
    { i: '06', t: '  exports: [FhirGateway],', c: '#D7E2EA' },
    { i: '07', t: '})', c: '#D7E2EA' },
    { i: '08', t: 'export class HealthcareModule {}', c: accent },
    { i: '09', t: '', c: '#9aa7b3' },
    { i: '10', t: '// 11 microservices · FHIR · HL7', c: '#5e6772' },
  ];
  return (
    <div className="w-full h-full bg-[#0B0C10] p-5 sm:p-7 mono text-[11px] sm:text-[12px] leading-relaxed">
      <div className="flex gap-1.5 mb-4">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
      </div>
      {lines.map((l, idx) => (
        <div key={idx} className="flex gap-4">
          <span className="text-white/25 select-none w-5 text-right">{l.i}</span>
          <span style={{ color: l.c }}>{l.t || ' '}</span>
        </div>
      ))}
    </div>
  );
}
function ShieldMock({ accent }) {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="400" fill="#0B0C10" />
      <defs>
        <linearGradient id="sh-g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor="#18011F" />
        </linearGradient>
      </defs>
      <g transform="translate(300 200)">
        <path d="M0,-110 L92,-72 L92,30 C92,75 50,108 0,120 C-50,108 -92,75 -92,30 L-92,-72 Z" fill="url(#sh-g)" stroke="#D7E2EA" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M-30,-4 L-8,18 L34,-26" fill="none" stroke="#D7E2EA" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* hex grid */}
      {Array.from({ length: 24 }).map((_, i) => {
        const x = (i % 8) * 80 + 20;
        const y = Math.floor(i / 8) * 90 + 40 + ((i % 2) ? 0 : 25);
        return <circle key={i} cx={x} cy={y} r="2" fill="#D7E2EA" opacity="0.15" />;
      })}
      <text x="40" y="370" fill="#D7E2EA" opacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="11">
        // OWASP · MythX · MetaMask · EIP-712
      </text>
    </svg>
  );
}
function ChainMock({ accent }) {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="400" fill="#0B0C10" />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(${60 + i * 100}, 160)`}>
          <rect width="80" height="80" rx="10" fill="#15171D" stroke={i === 2 ? accent : '#23262E'} strokeWidth="2" />
          <text x="40" y="36" textAnchor="middle" fill="#D7E2EA" fontFamily="JetBrains Mono, monospace" fontSize="9">block</text>
          <text x="40" y="54" textAnchor="middle" fill="#D7E2EA" fontFamily="JetBrains Mono, monospace" fontSize="11" opacity="0.7">#{30491 + i}</text>
          {i < 4 && <path d={`M80,40 L100,40`} stroke={accent} strokeWidth="2" />}
        </g>
      ))}
      <text x="60" y="80" fill="#D7E2EA" fontFamily="JetBrains Mono, monospace" fontSize="11" opacity="0.6">
        ethereum / mainnet · openzeppelin
      </text>
      <text x="60" y="320" fill="#D7E2EA" fontFamily="JetBrains Mono, monospace" fontSize="11" opacity="0.6">
        500+ MAU · 1,000+ tx
      </text>
    </svg>
  );
}

/* ------- Marquee tile — branded chip showing a tech / capability ------- */
function MarqueeTile({ title, sub, accent = '#7621B0', kind = 'A' }) {
  return (
    <div
      className="relative shrink-0 rounded-2xl overflow-hidden border border-white/5 bg-[#101115]"
      style={{ width: 420, height: 270 }}
    >
      <div
        className="absolute -bottom-20 -right-16 w-56 h-56 rounded-full blur-3xl opacity-60"
        style={{ background: accent }}
      />
      <div className="absolute inset-0 stripes opacity-70" />
      {kind === 'A' && (
        <svg viewBox="0 0 420 270" className="absolute inset-0">
          <polyline points="0,180 60,160 110,170 160,130 220,150 280,90 340,110 420,70" fill="none" stroke={accent} strokeWidth="2.5" />
          <polyline points="0,210 60,200 110,205 160,180 220,188 280,150 340,164 420,135" fill="none" stroke="#D7E2EA" strokeWidth="1.5" opacity="0.5" />
        </svg>
      )}
      {kind === 'B' && (
        <svg viewBox="0 0 420 270" className="absolute inset-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={40 + i * 56} y={120 + (i % 2) * 20} width="36" height={90 - i * 8} rx="6" fill={accent} opacity={0.3 + i * 0.1} />
          ))}
        </svg>
      )}
      {kind === 'C' && (
        <svg viewBox="0 0 420 270" className="absolute inset-0">
          <circle cx="210" cy="150" r="70" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="210" cy="150" r="44" fill="none" stroke="#D7E2EA" strokeWidth="1.5" opacity="0.5" />
          <circle cx="210" cy="80" r="6" fill={accent} />
        </svg>
      )}
      {kind === 'D' && (
        <svg viewBox="0 0 420 270" className="absolute inset-0">
          {[40, 96, 152, 208, 264, 320, 376].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="60" x2={x} y2="230" stroke="#23262E" />
              <circle cx={x} cy={70 + ((i * 37) % 140)} r="4" fill={i % 2 ? accent : '#D7E2EA'} />
            </g>
          ))}
        </svg>
      )}
      {kind === 'E' && (
        <svg viewBox="0 0 420 270" className="absolute inset-0">
          <path d="M40,200 Q100,80 200,140 T380,90" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M40,220 Q100,140 200,180 T380,130" fill="none" stroke="#D7E2EA" strokeWidth="1.5" opacity="0.5" />
        </svg>
      )}
      <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
        <span className="mono text-[10px] tracking-widest uppercase text-white/60">{sub}</span>
        <span className="mono text-[10px] tracking-widest text-white/30">// {String(Math.floor(Math.random() * 90 + 10)).padStart(2, '0')}</span>
      </div>
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
        <h4 className="font-semibold uppercase text-[#D7E2EA] text-2xl leading-none tracking-tight">{title}</h4>
        <span className="mono text-[10px] tracking-widest text-white/40 uppercase">stack</span>
      </div>
    </div>
  );
}

Object.assign(window, {
  FadeIn, Magnet, AnimatedText,
  ContactButton, LiveProjectButton,
  OrbObject, MediaPlaceholder, ProjectMock, MarqueeTile,
});
