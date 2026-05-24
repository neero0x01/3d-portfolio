/* Sections for the Ahmad portfolio */
const { useRef: useRefS } = React;
const motionS = (window.Motion || window.FramerMotion).motion;
const useScrollS = (window.Motion || window.FramerMotion).useScroll;
const useTransformS = (window.Motion || window.FramerMotion).useTransform;

/* ============ HERO ============ */
function Hero() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="relative z-30">
        <nav className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          <a className="opacity-100 hover:opacity-70 transition-opacity duration-200" href="#about">About</a>
          <a className="opacity-100 hover:opacity-70 transition-opacity duration-200" href="#stack">Stack</a>
          <a className="opacity-100 hover:opacity-70 transition-opacity duration-200" href="#projects">Projects</a>
          <a className="opacity-100 hover:opacity-70 transition-opacity duration-200" href="#contact">Contact</a>
        </nav>
      </FadeIn>

      {/* Portrait centered absolutely */}
      <FadeIn delay={0.6} y={30} className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-[224px] sm:w-[288px] md:w-[352px] lg:w-[416px] pointer-events-auto">
          <Magnet padding={150} strength={3}>
            <PortraitFrame />
          </Magnet>
        </div>
      </FadeIn>

      {/* Hero heading */}
      <div className="flex-1 flex items-end relative">
        <div className="w-full overflow-hidden mt-6 sm:mt-4 md:-mt-5 px-2">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m ahmad
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a software engineer & security researcher building resilient products at scale
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

/* Portrait — silhouette + animated gradient ring. Original artwork. */
function PortraitFrame() {
  return (
    <div className="relative aspect-[3/4] w-full">
      {/* gradient halo */}
      <div className="absolute inset-0 -m-6 rounded-[40px] opacity-50 blur-2xl" style={{
        background: 'radial-gradient(60% 60% at 50% 60%, #7621B0 0%, rgba(118,33,176,0) 70%), radial-gradient(40% 40% at 80% 30%, #BE4C00 0%, rgba(190,76,0,0) 70%)',
      }} />
      {/* rotating border */}
      <div className="absolute inset-0 ring-spin rounded-[36px] p-[2px]" style={{
        background: 'conic-gradient(from 0deg, #7621B0, #B600A8, #BE4C00, #18011F, #7621B0)',
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }} />

      {/* main panel */}
      <div className="absolute inset-0 rounded-[36px] overflow-hidden bg-[#15171D] border border-white/5">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #1a1d22 0%, #0c0c0c 100%)',
        }} />
        {/* abstract silhouette */}
        <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="hair-g" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3a3f49" />
              <stop offset="100%" stopColor="#15171D" />
            </linearGradient>
            <linearGradient id="body-g" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#23262E" />
              <stop offset="100%" stopColor="#0C0C0C" />
            </linearGradient>
            <radialGradient id="face-g" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#5b6470" />
              <stop offset="80%" stopColor="#2a2d33" />
              <stop offset="100%" stopColor="#15171D" />
            </radialGradient>
          </defs>
          {/* shoulders / body */}
          <path d="M0,400 C0,310 60,260 150,260 C240,260 300,310 300,400 Z" fill="url(#body-g)" />
          {/* neck */}
          <rect x="128" y="220" width="44" height="60" rx="14" fill="url(#face-g)" />
          {/* head */}
          <ellipse cx="150" cy="170" rx="74" ry="86" fill="url(#face-g)" />
          {/* hair */}
          <path d="M76,150 C76,90 110,60 150,60 C190,60 224,90 224,150 C224,120 200,98 150,98 C100,98 76,120 76,150 Z" fill="url(#hair-g)" />
          {/* glasses */}
          <g stroke="#D7E2EA" strokeWidth="2" fill="none" opacity="0.6">
            <circle cx="124" cy="172" r="14" />
            <circle cx="176" cy="172" r="14" />
            <line x1="138" y1="172" x2="162" y2="172" />
          </g>
          {/* collar */}
          <path d="M110,280 L150,320 L190,280 L190,400 L110,400 Z" fill="#0C0C0C" opacity="0.7" />
        </svg>

        {/* badge tags */}
        <div className="absolute top-4 left-4 mono text-[10px] tracking-widest uppercase text-white/60">
          // muhammad ahmad
        </div>
        <div className="absolute top-4 right-4 mono text-[10px] tracking-widest text-white/40">
          v.2026
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="mono text-[10px] tracking-widest text-white/50 uppercase">London · UK</span>
          <span className="flex items-center gap-1.5 mono text-[10px] tracking-widest text-white/60 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            available
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============ MARQUEE ============ */
function Marquee() {
  const ref = useRefS(null);
  const [offset, setOffset] = React.useState(0);

  React.useEffect(() => {
    function onScroll() {
      const el = ref.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const next = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(next);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Row data — original branded tiles for stack & capabilities
  const rowA = [
    ['NestJS', 'backend · microservices', '#7621B0', 'A'],
    ['Next.js', 'frontend · ssr', '#BE4C00', 'B'],
    ['AWS', 'cloud · infra', '#B600A8', 'C'],
    ['Docker', 'containers', '#3b82f6', 'D'],
    ['Terraform', 'IaC', '#5b21b6', 'E'],
    ['Postgres', 'data · sql', '#0ea5e9', 'A'],
    ['MongoDB', 'data · doc', '#10b981', 'B'],
    ['gRPC', 'transport', '#7621B0', 'C'],
    ['Stripe', 'payments', '#BE4C00', 'D'],
    ['FHIR/HL7', 'healthcare', '#B600A8', 'E'],
    ['OpenAI', 'ml integration', '#7621B0', 'A'],
  ];
  const rowB = [
    ['Solidity', 'smart contracts', '#BE4C00', 'B'],
    ['MetaMask', 'web3 auth', '#7621B0', 'C'],
    ['MythX', 'formal verify', '#B600A8', 'D'],
    ['OWASP', 'app security', '#3b82f6', 'E'],
    ['OSINT', 'recon', '#7621B0', 'A'],
    ['Burp Suite', 'pentest', '#BE4C00', 'B'],
    ['HackTheBox', 'CTF', '#10b981', 'C'],
    ['Office 365', 'enterprise IT', '#0ea5e9', 'D'],
    ['Moodle', 'LMS', '#7621B0', 'E'],
    ['LAN / RJ-45', 'infra hands-on', '#BE4C00', 'A'],
  ];

  const tripled = (arr) => [...arr, ...arr, ...arr];

  return (
    <section ref={ref} id="stack" className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="px-6 md:px-10 mb-8 sm:mb-10 md:mb-14 flex items-end justify-between gap-6">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase tracking-tight leading-none" style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}>
            The Stack
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <span className="mono text-[10px] sm:text-xs tracking-widest uppercase text-white/40">// 5+ years · production-grade</span>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-3">
        <div className="overflow-hidden">
          <div
            className="flex gap-3 will-change-transform"
            style={{ transform: `translateX(${offset - 200}px)` }}
          >
            {tripled(rowA).map((t, i) => (
              <MarqueeTile key={'a' + i} title={t[0]} sub={t[1]} accent={t[2]} kind={t[3]} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            className="flex gap-3 will-change-transform"
            style={{ transform: `translateX(${-(offset - 200)}px)` }}
          >
            {tripled(rowB).map((t, i) => (
              <MarqueeTile key={'b' + i} title={t[0]} sub={t[1]} accent={t[2]} kind={t[3]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20">
      {/* Corner decorations */}
      <FadeIn delay={0.1} duration={0.9} x={-80} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] float-y">
        <OrbObject variant="moon" className="w-[120px] sm:w-[160px] md:w-[210px]" />
      </FadeIn>
      <FadeIn delay={0.15} duration={0.9} x={80} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] float-y" style={{ animationDelay: '-2s' }}>
        <OrbObject variant="cube" className="w-[120px] sm:w-[160px] md:w-[210px]" />
      </FadeIn>
      <FadeIn delay={0.25} duration={0.9} x={-80} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] float-y" style={{ animationDelay: '-1s' }}>
        <OrbObject variant="torus" className="w-[100px] sm:w-[140px] md:w-[180px]" />
      </FadeIn>
      <FadeIn delay={0.3} duration={0.9} x={80} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] float-y" style={{ animationDelay: '-3s' }}>
        <OrbObject variant="spheres" className="w-[130px] sm:w-[170px] md:w-[220px]" />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16 max-w-4xl mx-auto text-center">
        <FadeIn y={40}>
          <h2 className="hero-heading font-black uppercase tracking-tight leading-none" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text="With more than five years engineering software, i focus on backend systems, secure architectures, and full-stack web. i enjoy working with teams that ship real products — healthcare microservices, AI moderation, smart contracts, internal tooling — and want them built well. Let's build something resilient together."
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[640px] mx-auto"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
          <FadeIn delay={0.1}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
function Services() {
  const items = [
    {
      no: '01',
      name: 'Backend Engineering',
      desc: 'Production microservices in NestJS and Node.js — clean ERDs, queues, gRPC, and Stripe workflows. Architected an 11-service healthcare platform on FHIR / HL7.',
    },
    {
      no: '02',
      name: 'Cybersecurity',
      desc: 'Threat modelling, secure code review, and pentest. OWASP, CSP headers, input sanitisation, MetaMask + EIP-712, MythX formal verification on smart contracts.',
    },
    {
      no: '03',
      name: 'Cloud & DevOps',
      desc: 'AWS (SQS, SNS, ECR, S3) with Terraform, Docker, and CI/CD pipelines. Build APK artifacts, deploy multi-tenant Next.js, and keep environments reproducible.',
    },
    {
      no: '04',
      name: 'Full-Stack Web',
      desc: 'Responsive Next.js + Tailwind apps with measurable wins — 36% mobile lift, 25% bounce-rate drop, 70% faster MVP turnaround. Built for users, instrumented for product.',
    },
    {
      no: '05',
      name: 'Web3 & Smart Contracts',
      desc: 'Gas-efficient Solidity using OpenZeppelin libraries. Mitigated reentrancy, overflow, and front-running for 500+ MAU on Ethereum, with EIP-712 signed sessions.',
    },
  ];
  return (
    <section className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn>
        <h2 className="text-[#0C0C0C] font-black uppercase text-center tracking-tight leading-none mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {items.map((it, i) => (
          <FadeIn key={it.no} delay={i * 0.1}>
            <div
              className="flex items-start gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{ borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : 'none', borderBottom: '1px solid rgba(12,12,12,0.15)' }}
            >
              <span
                className="text-[#0C0C0C] font-black leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {it.no}
              </span>
              <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3 className="text-[#0C0C0C] font-medium uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {it.name}
                </h3>
                <p
                  className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
                >
                  {it.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ============ PROJECTS ============ */
function Projects() {
  const ref = useRefS(null);
  const { scrollYProgress } = useScrollS({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const projects = [
    {
      no: '01',
      tag: 'RedBuffer · Islamabad',
      name: 'Operation Bluebird',
      desc: 'AI-driven social media moderation platform with custom ML models and OpenAI integrations for real-time content review. Admin panel with advanced filtration boosted review efficiency by 32%.',
      accents: ['#7621B0', '#B600A8'],
      mocks: ['dashboard', 'graph', 'mobile'],
    },
    {
      no: '02',
      tag: 'Brackets · Healthcare',
      name: 'FHIR Microservices',
      desc: '11-service NestJS architecture backed by FHIR/HL7. gRPC + AWS SQS/SNS for reliability (+19%), Stripe-powered invoicing (+31%), and a multi-tenant Next.js front-end.',
      accents: ['#BE4C00', '#7621B0'],
      mocks: ['graph', 'code', 'dashboard'],
    },
    {
      no: '03',
      tag: 'Final Year Project · GIFT',
      name: 'Secure Smart Contracts',
      desc: 'Gas-efficient Solidity with OpenZeppelin + MythX formal verification, MetaMask + EIP-712 signed sessions, encrypted Next.js/Express APIs — tamper-proof for 500+ MAU.',
      accents: ['#B600A8', '#BE4C00'],
      mocks: ['shield', 'chain', 'code'],
    },
  ];

  return (
    <section
      ref={ref}
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 pb-32"
    >
      <div className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-center tracking-tight leading-none" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            Projects
          </h2>
        </FadeIn>
      </div>

      <div className="mt-10 sm:mt-14 md:mt-20">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.no}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const range = [index / total, 1];
  const scale = useTransformS(progress, range, [1, targetScale]);

  return (
    <div className="h-[85vh] sticky" style={{ top: `${96 + index * 12}px` }}>
      <motionS.div
        style={{ scale, top: `${index * 28}px` }}
        className="relative mx-auto max-w-[1400px] w-[94%] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 overflow-hidden"
      >
        {/* Top row */}
        <div className="flex items-start sm:items-center justify-between gap-4 sm:gap-6 mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-10 min-w-0">
            <span className="text-[#D7E2EA] font-black leading-none shrink-0" style={{ fontSize: 'clamp(2.5rem, 7vw, 100px)' }}>
              {project.no}
            </span>
            <div className="flex flex-col gap-1 sm:gap-2 min-w-0">
              <span className="mono text-[10px] sm:text-xs tracking-widest uppercase text-white/50">{project.tag}</span>
              <h3 className="text-[#D7E2EA] font-medium uppercase tracking-tight leading-none truncate" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.4rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Description */}
        <p className="text-[#D7E2EA]/70 font-light leading-relaxed max-w-2xl mb-4 sm:mb-6 md:mb-8 ml-1" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.05rem)' }}>
          {project.desc}
        </p>

        {/* Two-column grid */}
        <div className="grid grid-cols-[40%_60%] gap-2 sm:gap-3 md:gap-4">
          {/* Left column */}
          <div className="flex flex-col gap-2 sm:gap-3 md:gap-4">
            <ProjectMock
              kind={project.mocks[0]}
              accent={project.accents[0]}
              label={`${project.name} · view 01`}
              className="rounded-[28px] sm:rounded-[36px] md:rounded-[44px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <ProjectMock
              kind={project.mocks[1]}
              accent={project.accents[1]}
              label={`${project.name} · view 02`}
              className="rounded-[28px] sm:rounded-[36px] md:rounded-[44px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          {/* Right column */}
          <ProjectMock
            kind={project.mocks[2]}
            accent={project.accents[0]}
            label={`${project.name} · hero`}
            className="rounded-[28px] sm:rounded-[36px] md:rounded-[44px] h-full"
          />
        </div>
      </motionS.div>
    </div>
  );
}

/* ============ FOOTER / CONTACT ============ */
function Footer() {
  return (
    <section id="contact" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-28 md:py-36 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-10 text-center">
        <FadeIn>
          <span className="mono text-[10px] sm:text-xs tracking-widest uppercase text-white/40">// get in touch</span>
        </FadeIn>
        <FadeIn delay={0.1} y={40}>
          <h2 className="hero-heading font-black uppercase tracking-tight leading-[0.9]" style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}>
            Let&apos;s build<br />something real.
          </h2>
        </FadeIn>
        <FadeIn delay={0.25}>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <ContactButton href="mailto:muhammadahmad789124@gmail.com" />
            <a
              href="https://github.com/neero0x01"
              className="text-[#D7E2EA] uppercase tracking-widest text-xs sm:text-sm font-medium hover:opacity-70 transition-opacity"
            >
              Github ↗
            </a>
            <a
              href="https://linkedin.com/in/neero0x01"
              className="text-[#D7E2EA] uppercase tracking-widest text-xs sm:text-sm font-medium hover:opacity-70 transition-opacity"
            >
              LinkedIn ↗
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-6 mt-12 sm:mt-16 text-left">
            {[
              ['Email', 'muhammadahmad789124@gmail.com'],
              ['Phone', '07983 243971'],
              ['Based in', 'London, United Kingdom'],
              ['Status', 'Open to roles & collab'],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1.5">
                <span className="mono text-[10px] tracking-widest uppercase text-white/40">{k}</span>
                <span className="text-[#D7E2EA] text-sm sm:text-base font-light">{v}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.6}>
          <span className="mono text-[10px] tracking-widest uppercase text-white/30 mt-16 sm:mt-20">
            © 2026 Muhammad Ahmad · Designed & engineered in London
          </span>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, Marquee, About, Services, Projects, Footer });
