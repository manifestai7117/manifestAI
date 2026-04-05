import React, { useState, useEffect, useRef } from 'react';

// ─── THEME & GLOBAL STYLES ───────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #0d0d0d;
      --paper: #f5f0e8;
      --cream: #faf7f2;
      --gold: #c9a84c;
      --gold-light: #e8d5a3;
      --gold-dark: #8b6914;
      --sage: #7a9e7e;
      --blush: #c9806a;
      --midnight: #1a1a2e;
      --charcoal: #2d2d2d;
      --muted: #7a7a7a;
      --border: rgba(201,168,76,0.25);
      --font-display: 'Cormorant Garamond', serif;
      --font-body: 'DM Sans', sans-serif;
      --font-mono: 'Space Mono', monospace;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: var(--font-body);
      background: var(--cream);
      color: var(--ink);
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--cream); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes pulse-gold {
      0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); }
      50%       { box-shadow: 0 0 0 12px rgba(201,168,76,0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-10px); }
    }
    @keyframes ticker {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes gradientShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes typewriter {
      from { width: 0; }
      to   { width: 100%; }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to   { transform: translateX(0); opacity: 1; }
    }
    @keyframes progressFill {
      from { width: 0%; }
      to   { width: var(--target-width); }
    }

    .grain-overlay {
      position: fixed; inset: 0; pointer-events: none; z-index: 9999;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
      opacity: 0.4;
    }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--ink); color: var(--gold);
      font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.15em;
      text-transform: uppercase; padding: 14px 32px; border: none; cursor: pointer;
      transition: all 0.3s ease; position: relative; overflow: hidden;
    }
    .btn-primary::before {
      content: ''; position: absolute; inset: 0;
      background: var(--gold); transform: translateX(-101%);
      transition: transform 0.3s ease;
    }
    .btn-primary:hover::before { transform: translateX(0); }
    .btn-primary:hover { color: var(--ink); }
    .btn-primary span { position: relative; z-index: 1; }

    .btn-gold {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--gold); color: var(--ink);
      font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.15em;
      text-transform: uppercase; padding: 16px 36px; border: none; cursor: pointer;
      transition: all 0.3s ease; animation: pulse-gold 2s infinite;
    }
    .btn-gold:hover { background: var(--gold-dark); color: white; transform: translateY(-2px); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--ink);
      font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.15em;
      text-transform: uppercase; padding: 14px 32px;
      border: 1px solid var(--ink); cursor: pointer; transition: all 0.3s ease;
    }
    .btn-ghost:hover { background: var(--ink); color: var(--gold); }

    .section-label {
      font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.3em;
      text-transform: uppercase; color: var(--gold); margin-bottom: 16px;
      display: flex; align-items: center; gap: 12px;
    }
    .section-label::before {
      content: ''; width: 40px; height: 1px; background: var(--gold);
    }

    .display-heading {
      font-family: var(--font-display); font-weight: 300;
      line-height: 1.05; letter-spacing: -0.02em;
    }

    input, textarea, select {
      font-family: var(--font-body);
      border: 1px solid var(--border);
      background: rgba(255,255,255,0.6);
      padding: 14px 18px; outline: none; width: 100%;
      transition: border-color 0.2s, box-shadow 0.2s;
      color: var(--ink); font-size: 15px;
      border-radius: 0;
    }
    input:focus, textarea:focus, select:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
    }

    .card {
      background: white; border: 1px solid var(--border);
      padding: 32px; transition: all 0.3s ease;
    }
    .card:hover {
      border-color: var(--gold);
      box-shadow: 0 8px 40px rgba(201,168,76,0.12);
      transform: translateY(-4px);
    }

    .tag {
      font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.2em;
      text-transform: uppercase; padding: 5px 12px;
      border: 1px solid var(--border); color: var(--muted);
      display: inline-block;
    }

    .divider {
      width: 100%; height: 1px; background: var(--border); margin: 0;
    }

    .gold-text {
      background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light), var(--gold));
      background-size: 300% 300%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: gradientShift 4s ease infinite;
    }

    .modal-overlay {
      position: fixed; inset: 0; background: rgba(13,13,13,0.85);
      z-index: 1000; display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.3s ease; backdrop-filter: blur(4px); padding: 20px;
    }

    .toast {
      position: fixed; bottom: 32px; right: 32px; z-index: 2000;
      background: var(--ink); color: var(--gold);
      font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em;
      padding: 14px 24px; animation: slideIn 0.4s ease;
      border-left: 3px solid var(--gold);
    }

    @media (max-width: 768px) {
      .hide-mobile { display: none !important; }
    }
  `}</style>
);

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = 'currentColor' }) => {
  const icons = {
    star: (
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    ),
    check: <polyline points="20,6 9,17 4,12" />,
    arrow: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12,5 19,12 12,19" />
      </>
    ),
    goal: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
    art: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21,15 16,10 5,21" />
      </>
    ),
    coach: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    ),
    community: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    streak: (
      <>
        <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
      </>
    ),
    print: (
      <>
        <polyline points="6,9 6,2 18,2 18,9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </>
    ),
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    sparkle: (
      <>
        <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
        <path d="M19 3l.75 2.25L22 6l-2.25.75L19 9l-.75-2.25L16 6l2.25-.75z" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    play: (
      <>
        <polygon points="5,3 19,12 5,21" />
      </>
    ),
    menu: (
      <>
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    ),
    send: (
      <>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22,2 15,22 11,13 2,9" />
      </>
    ),
    refresh: (
      <>
        <polyline points="23,4 23,10 17,10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
};

// ─── TICKER ──────────────────────────────────────────────────────────────────
const Ticker = () => {
  const items = [
    'MANIFEST YOUR REALITY',
    '✦',
    'AI-POWERED VISION',
    '✦',
    'DAILY ACCOUNTABILITY',
    '✦',
    'BUILT FOR ACTION',
    '✦',
    'NOT JUST A PRETTY BOARD',
    '✦',
    'YOUR GOALS. MADE REAL.',
    '✦',
  ];
  const text = [...items, ...items].join('  ');
  return (
    <div
      style={{
        background: var_ink,
        color: var_gold,
        overflow: 'hidden',
        padding: '10px 0',
        borderTop: '1px solid rgba(201,168,76,0.3)',
        borderBottom: '1px solid rgba(201,168,76,0.3)',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
          animation: 'ticker 25s linear infinite',
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          letterSpacing: '0.25em',
        }}
      >
        {text}&nbsp;&nbsp;&nbsp;{text}
      </div>
    </div>
  );
};

// — Inline style helpers
const var_ink = '#0d0d0d';
const var_gold = '#c9a84c';
const var_paper = '#f5f0e8';
const var_cream = '#faf7f2';
const var_border = 'rgba(201,168,76,0.25)';
const var_muted = '#7a7a7a';

// ─── NAV ─────────────────────────────────────────────────────────────────────
const Nav = ({ onCTA }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(250,247,242,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--border)'
          : '1px solid transparent',
        transition: 'all 0.4s ease',
        padding: '0 40px',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 72,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            fontWeight: 400,
            letterSpacing: '-0.02em',
          }}
        >
          manifest<span style={{ color: var_gold }}>.</span>
        </div>
        <div
          className="hide-mobile"
          style={{ display: 'flex', alignItems: 'center', gap: 40 }}
        >
          {['How It Works', 'Features', 'Pricing', 'Stories'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, '-')}`}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: var_ink,
                opacity: 0.7,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.opacity = 1)}
              onMouseLeave={(e) => (e.target.style.opacity = 0.7)}
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className="btn-primary hide-mobile"
          onClick={onCTA}
          style={{ padding: '12px 24px' }}
        >
          <span>Start Free</span>
          <Icon name="arrow" size={14} />
        </button>
        <button
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'none',
          }}
          className="show-mobile"
          onClick={() => setMobileOpen(true)}
        >
          <Icon name="menu" />
        </button>
      </div>
    </nav>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const Hero = ({ onCTA }) => {
  const [typed, setTyped] = useState('');
  const goals = [
    'launch your startup',
    'run a marathon',
    'find deep love',
    'build real wealth',
    'live on your terms',
  ];
  const [goalIdx, setGoalIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = goals[goalIdx];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setTyped(current.slice(0, typed.length + 1));
          if (typed.length + 1 === current.length)
            setTimeout(() => setIsDeleting(true), 2000);
        } else {
          setTyped(current.slice(0, typed.length - 1));
          if (typed.length === 0) {
            setIsDeleting(false);
            setGoalIdx((goalIdx + 1) % goals.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [typed, isDeleting, goalIdx]);

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '120px 40px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background elements */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(122,158,126,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative grid lines */}
      {[25, 50, 75].map((p) => (
        <div
          key={p}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${p}%`,
            width: 1,
            background: 'rgba(201,168,76,0.06)',
            pointerEvents: 'none',
          }}
        />
      ))}

      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
      >
        {/* Left */}
        <div style={{ animation: 'fadeUp 1s ease both' }}>
          <div className="section-label">The Future of Goal Setting</div>
          <h1
            className="display-heading"
            style={{
              fontSize: 'clamp(52px, 6vw, 88px)',
              marginBottom: 32,
              color: var_ink,
            }}
          >
            Vision boards{' '}
            <em style={{ fontStyle: 'italic', color: var_gold }}>didn't</em>
            <br />
            work because
            <br />
            they were{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              passive.
              <svg
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: 0,
                  width: '100%',
                }}
                height="8"
                viewBox="0 0 200 8"
              >
                <path
                  d="M0 6 Q50 0 100 6 Q150 12 200 6"
                  stroke={var_gold}
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </span>
          </h1>
          <p
            style={{
              fontSize: 18,
              color: var_muted,
              lineHeight: 1.7,
              maxWidth: 480,
              marginBottom: 40,
            }}
          >
            Manifest transforms your goals into living, breathing systems —
            AI-generated vision art + daily coaching + accountability that
            actually moves you forward.
          </p>

          {/* Typewriter goal */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 48,
              padding: '18px 24px',
              background: 'white',
              border: `1px solid ${var_border}`,
              maxWidth: 480,
            }}
          >
            <Icon name="goal" size={18} color={var_gold} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: var_muted,
              }}
            >
              Today I will{' '}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: var_ink,
                minWidth: 200,
              }}
            >
              {typed}
              <span
                style={{
                  animation: 'blink 1s infinite',
                  borderRight: `2px solid ${var_gold}`,
                  marginLeft: 1,
                }}
              />
            </span>
          </div>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button className="btn-gold" onClick={onCTA}>
              <Icon name="sparkle" size={14} />
              <span>Create My Vision — Free</span>
            </button>
            <button
              className="btn-ghost"
              onClick={() =>
                document
                  .getElementById('how-it-works')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <Icon name="play" size={14} />
              <span>See How It Works</span>
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              marginTop: 40,
            }}
          >
            {[
              ['12k+', 'Goals Created'],
              ['94%', 'Stay on Track'],
              ['4.9★', 'Rating'],
            ].map(([val, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 28,
                    fontWeight: 500,
                    color: var_ink,
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: var_muted,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating art cards */}
        <div
          style={{
            position: 'relative',
            height: 560,
            animation: 'fadeUp 1s ease 0.3s both',
          }}
          className="hide-mobile"
        >
          {[
            {
              goal: 'Launch my tech startup',
              tag: 'Career',
              color: '#1a1a2e',
              angle: -6,
              top: 0,
              left: 40,
              delay: '0s',
            },
            {
              goal: 'Run a marathon in under 4h',
              tag: 'Health',
              color: '#2d4a2d',
              angle: 4,
              top: 60,
              left: 160,
              delay: '0.5s',
            },
            {
              goal: 'Financial freedom by 35',
              tag: 'Wealth',
              color: '#4a2d1a',
              angle: -3,
              top: 220,
              left: 20,
              delay: '1s',
            },
            {
              goal: 'Deep meaningful love',
              tag: 'Love',
              color: '#4a1a2e',
              angle: 5,
              top: 280,
              left: 200,
              delay: '1.5s',
            },
          ].map(({ goal, tag, color, angle, top, left, delay }) => (
            <div
              key={goal}
              style={{
                position: 'absolute',
                top,
                left,
                width: 220,
                height: 280,
                background: color,
                border: `1px solid rgba(201,168,76,0.3)`,
                transform: `rotate(${angle}deg)`,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                animation: `float 6s ease-in-out ${delay} infinite`,
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  letterSpacing: '0.2em',
                  color: 'rgba(201,168,76,0.7)',
                  textTransform: 'uppercase',
                }}
              >
                {tag}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    color: 'rgba(255,255,255,0.9)',
                    lineHeight: 1.3,
                    marginBottom: 16,
                  }}
                >
                  {goal}
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: i < 3 ? var_gold : 'rgba(201,168,76,0.3)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TICKER SECTION ───────────────────────────────────────────────────────────
const TickerSection = () => {
  const items = [
    'MANIFEST YOUR REALITY ✦',
    'AI VISION ART ✦',
    'DAILY COACHING ✦',
    'BUILT FOR ACTION ✦',
    'NOT JUST A BOARD ✦',
    'YOUR GOALS. REAL. ✦',
  ];
  const doubled = [...items, ...items];
  return (
    <div
      style={{
        background: var_ink,
        overflow: 'hidden',
        padding: '12px 0',
        borderTop: `1px solid rgba(201,168,76,0.3)`,
        borderBottom: `1px solid rgba(201,168,76,0.3)`,
      }}
    >
      <div style={{ display: 'flex', gap: 0 }}>
        <div
          style={{
            display: 'inline-flex',
            gap: 0,
            animation: 'ticker 30s linear infinite',
            whiteSpace: 'nowrap',
          }}
        >
          {doubled.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.25em',
                color: var_gold,
                padding: '0 32px',
                borderRight: `1px solid rgba(201,168,76,0.2)`,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      icon: 'goal',
      title: 'Define Your Goal',
      desc: 'Answer a powerful 5-minute questionnaire. We go deep — your why, your obstacles, your timeline, your aesthetic. Not just "what" but "who you become."',
      tag: 'Personalization Engine',
    },
    {
      num: '02',
      icon: 'sparkle',
      title: 'AI Creates Your Vision Art',
      desc: "Our AI generates 5 personalized visual concepts — each one a piece of art you'd hang on your wall. Not stock photos. Not generic. Yours.",
      tag: 'AI Image Generation',
    },
    {
      num: '03',
      icon: 'coach',
      title: 'Meet Your AI Coach',
      desc: 'Your coach knows your goal, your history, your patterns. Daily check-ins. Weekly reviews. Instant answers. Available 24/7.',
      tag: 'AI Coaching',
    },
    {
      num: '04',
      icon: 'streak',
      title: 'Track & Build Momentum',
      desc: 'Daily micro-check-ins build streaks. Milestones unlock new art. Progress becomes visible. Momentum becomes identity.',
      tag: 'Accountability System',
    },
    {
      num: '05',
      icon: 'print',
      title: 'Print & Place Your Vision',
      desc: 'Order museum-quality prints delivered to your door. Your vision art, physically in your space — the most powerful daily reminder.',
      tag: 'Print on Demand',
    },
    {
      num: '06',
      icon: 'community',
      title: 'Join Goal Circles',
      desc: 'Find 3–5 people chasing the same goal. Share progress. Celebrate wins. Be held accountable. The community makes it real.',
      tag: 'Peer Accountability',
    },
  ];

  return (
    <section
      id="how-it-works"
      style={{ padding: '120px 40px', background: var_cream }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: 80,
            marginBottom: 80,
          }}
        >
          <div>
            <div className="section-label">The System</div>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(40px, 4vw, 60px)' }}
            >
              Six steps to
              <br />
              <span className="gold-text">make it real</span>
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <p
              style={{
                fontSize: 18,
                color: var_muted,
                lineHeight: 1.7,
                maxWidth: 480,
              }}
            >
              Every feature is designed around one truth: goals die in
              isolation. Manifest wraps your goal in art, AI, community, and
              daily action — so it lives.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 2,
          }}
        >
          {steps.map(({ num, icon, title, desc, tag }, i) => (
            <div
              key={num}
              className="card"
              style={{
                padding: 40,
                animation: `fadeUp 0.6s ease ${i * 0.1}s both`,
                background: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 64,
                    fontWeight: 300,
                    color: 'rgba(201,168,76,0.2)',
                    lineHeight: 1,
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    padding: 12,
                    background: var_cream,
                    border: `1px solid ${var_border}`,
                  }}
                >
                  <Icon name={icon} size={20} color={var_gold} />
                </div>
              </div>
              <div className="tag" style={{ marginBottom: 16 }}>
                {tag}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 26,
                  fontWeight: 400,
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}
              >
                {title}
              </h3>
              <p style={{ color: var_muted, lineHeight: 1.7, fontSize: 15 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── AI COACH DEMO ────────────────────────────────────────────────────────────
const AICoachDemo = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hey! I'm your Manifest coach. I know you want to launch your startup in 6 months. How are you feeling about your progress today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scroll = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(scroll, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const history = [...messages, { role: 'user', text: userMsg }];
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are a powerful, warm, direct life and goal coach inside the Manifest app. The user is working toward a personal goal. Keep responses concise (2-3 sentences max), actionable, and deeply personalized. Be specific. Be human. Be motivating without being cheesy. Reference what they've told you. End responses with one clear action or question. Never use bullet points in this chat.`,
          messages: history.map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      const data = await response.json();
      const text =
        data.content?.find((b) => b.type === 'text')?.text ||
        "Let's keep moving forward — what's one thing you can do in the next hour?";
      setMessages((prev) => [...prev, { role: 'assistant', text }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: "Let's keep the momentum going — what's one small action you can take right now toward your goal?",
        },
      ]);
    }
    setLoading(false);
  };

  return (
    <section
      id="features"
      style={{ padding: '120px 40px', background: var_ink }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
      >
        <div>
          <div className="section-label" style={{ color: var_gold }}>
            <span
              style={{
                background: var_gold,
                width: 40,
                height: 1,
                display: 'inline-block',
                marginRight: 12,
              }}
            />
            Live AI Demo
          </div>
          <h2
            className="display-heading"
            style={{
              fontSize: 'clamp(40px, 4vw, 64px)',
              color: 'white',
              marginBottom: 24,
            }}
          >
            Your coach knows
            <br />
            <em style={{ color: var_gold, fontStyle: 'italic' }}>everything</em>
            <br />
            about your goal
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 16,
              lineHeight: 1.7,
              marginBottom: 32,
              maxWidth: 440,
            }}
          >
            This is a live demo of your Manifest AI coach. Ask it anything about
            your goals. It's not a chatbot — it's an accountability partner
            trained on behavioral science, habit formation, and goal psychology.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              '24/7 availability — coach in your pocket',
              'Knows your full goal history & patterns',
              'Adapts tone to your mood and progress',
              'Weekly performance reviews & insights',
            ].map((f) => (
              <div
                key={f}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    background: 'rgba(201,168,76,0.15)',
                    border: `1px solid ${var_gold}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name="check" size={10} color={var_gold} />
                </div>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                  {f}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat UI */}
        <div
          style={{
            background: '#111',
            border: `1px solid rgba(201,168,76,0.2)`,
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '16px 24px',
              borderBottom: `1px solid rgba(201,168,76,0.15)`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: 'linear-gradient(135deg, #c9a84c, #8b6914)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="sparkle" size={14} color="white" />
            </div>
            <div>
              <div style={{ color: 'white', fontSize: 13, fontWeight: 500 }}>
                Manifest Coach
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#4CAF50',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.15em',
                  }}
                >
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              height: 320,
              overflowY: 'auto',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent:
                    msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    padding: '12px 16px',
                    fontSize: 14,
                    lineHeight: 1.6,
                    background:
                      msg.role === 'user' ? var_gold : 'rgba(255,255,255,0.06)',
                    color:
                      msg.role === 'user' ? var_ink : 'rgba(255,255,255,0.85)',
                    borderRadius:
                      msg.role === 'user'
                        ? '12px 12px 0 12px'
                        : '0 12px 12px 12px',
                    animation: 'fadeUp 0.3s ease',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.06)',
                  width: 'fit-content',
                  borderRadius: '0 12px 12px 12px',
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: var_gold,
                      animation: `blink 1s ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              padding: '16px 24px',
              borderTop: `1px solid rgba(201,168,76,0.15)`,
              display: 'flex',
              gap: 12,
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Talk to your coach..."
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid rgba(201,168,76,0.2)`,
                color: 'white',
                fontSize: 14,
                padding: '12px 16px',
                flex: 1,
              }}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                background: var_gold,
                border: 'none',
                padding: '12px 16px',
                cursor: 'pointer',
                opacity: !input.trim() || loading ? 0.5 : 1,
                transition: 'opacity 0.2s',
              }}
            >
              <Icon name="send" size={16} color={var_ink} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FEATURES GRID ────────────────────────────────────────────────────────────
const FeaturesGrid = () => {
  const features = [
    {
      icon: 'art',
      title: 'AI Vision Art',
      desc: 'Instant personalized artwork generated from your goals. 5 unique concepts per goal. Styles from minimalist to maximalist.',
      size: 'large',
    },
    {
      icon: 'streak',
      title: 'Streak System',
      desc: 'Daily check-ins build unbreakable habits. Lose your streak, lose your momentum. Keep it, keep your identity.',
      size: 'small',
    },
    {
      icon: 'community',
      title: 'Goal Circles',
      desc: 'Matched with 3–5 people on the same journey. Weekly group check-ins. Shared accountability.',
      size: 'small',
    },
    {
      icon: 'coach',
      title: 'AI Life Coach',
      desc: 'Context-aware coaching. Knows your history, patterns, and blockers. Available any time.',
      size: 'large',
    },
    {
      icon: 'print',
      title: 'Print Shop',
      desc: 'Museum-quality prints. Delivered to your door. Canvas, poster, or framed art.',
      size: 'small',
    },
    {
      icon: 'goal',
      title: 'Goal Roadmap',
      desc: 'Break any goal into 30/60/90 day milestones. AI-generated action plans.',
      size: 'small',
    },
  ];

  return (
    <section style={{ padding: '120px 40px', background: var_paper }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Everything You Need
          </div>
          <h2
            className="display-heading"
            style={{ fontSize: 'clamp(40px, 4vw, 64px)' }}
          >
            Built to turn vision
            <br />
            into <span className="gold-text">velocity</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'auto auto',
            gap: 2,
          }}
        >
          {features.map(({ icon, title, desc, size }, i) => (
            <div
              key={title}
              className="card"
              style={{
                gridColumn:
                  size === 'large' && i === 0
                    ? 'span 2'
                    : size === 'large'
                    ? 'span 2'
                    : 'span 1',
                padding: size === 'large' ? 56 : 40,
                background: 'white',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  opacity: 0.04,
                }}
              >
                <Icon name={icon} size={120} color={var_ink} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <Icon name={icon} size={24} color={var_gold} />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: size === 'large' ? 32 : 24,
                  fontWeight: 400,
                  marginBottom: 12,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  color: var_muted,
                  lineHeight: 1.7,
                  fontSize: 15,
                  maxWidth: 400,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── PRICING ─────────────────────────────────────────────────────────────────
const Pricing = ({ onCTA }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      desc: 'Start your first goal. See what manifest can do.',
      features: [
        '1 goal board',
        '3 AI art concepts',
        'Basic daily reminders',
        '30-day AI coaching trial',
      ],
      cta: 'Start Free',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: '/month',
      desc: 'For serious goal setters ready to move fast.',
      features: [
        'Unlimited goals',
        '5 AI art concepts per goal',
        'Full AI life coach',
        'Streak tracking & analytics',
        'Goal Circles (community)',
        '20% off print orders',
        'Weekly AI progress reports',
      ],
      cta: 'Start Pro Free',
      highlight: true,
    },
    {
      name: 'Elite',
      price: '$29',
      period: '/month',
      desc: 'For those who refuse to leave goals to chance.',
      features: [
        'Everything in Pro',
        '1-on-1 human coach session/mo',
        'Premium art styles library',
        'Free monthly print included',
        'Early access to new features',
        'Priority support',
        'Goal accountability guarantee',
      ],
      cta: 'Get Elite',
      highlight: false,
    },
  ];

  return (
    <section
      id="pricing"
      style={{ padding: '120px 40px', background: var_cream }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Simple Pricing
          </div>
          <h2
            className="display-heading"
            style={{ fontSize: 'clamp(40px, 4vw, 64px)' }}
          >
            Invest in your
            <br />
            <span className="gold-text">future self</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
            maxWidth: 1000,
            margin: '0 auto',
          }}
        >
          {plans.map(
            ({ name, price, period, desc, features, cta, highlight }) => (
              <div
                key={name}
                style={{
                  background: highlight ? var_ink : 'white',
                  border: highlight
                    ? `1px solid ${var_gold}`
                    : `1px solid ${var_border}`,
                  padding: 48,
                  position: 'relative',
                  transform: highlight ? 'scale(1.04)' : 'scale(1)',
                  zIndex: highlight ? 1 : 0,
                }}
              >
                {highlight && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -14,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: var_gold,
                      color: var_ink,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      letterSpacing: '0.2em',
                      padding: '5px 16px',
                      textTransform: 'uppercase',
                    }}
                  >
                    Most Popular
                  </div>
                )}
                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      letterSpacing: '0.2em',
                      color: highlight ? var_gold : var_muted,
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    {name}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 4,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 56,
                        fontWeight: 300,
                        color: highlight ? 'white' : var_ink,
                      }}
                    >
                      {price}
                    </span>
                    <span
                      style={{
                        color: highlight ? 'rgba(255,255,255,0.4)' : var_muted,
                        fontSize: 14,
                      }}
                    >
                      {period}
                    </span>
                  </div>
                  <p
                    style={{
                      color: highlight ? 'rgba(255,255,255,0.5)' : var_muted,
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    {desc}
                  </p>
                </div>

                <div
                  className="divider"
                  style={{
                    marginBottom: 24,
                    background: highlight ? 'rgba(201,168,76,0.2)' : var_border,
                  }}
                />

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    marginBottom: 32,
                  }}
                >
                  {features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{ flexShrink: 0, marginTop: 2 }}>
                        <Icon name="check" size={14} color={var_gold} />
                      </div>
                      <span
                        style={{
                          fontSize: 14,
                          color: highlight ? 'rgba(255,255,255,0.7)' : var_ink,
                          lineHeight: 1.5,
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onCTA}
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: 'none',
                    cursor: 'pointer',
                    background: highlight ? var_gold : 'transparent',
                    color: highlight ? var_ink : var_ink,
                    border: highlight ? 'none' : `1px solid ${var_ink}`,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    transition: 'all 0.2s',
                    ...(highlight && { animation: 'pulse-gold 2s infinite' }),
                  }}
                  onMouseEnter={(e) => {
                    if (!highlight) {
                      e.target.style.background = var_ink;
                      e.target.style.color = var_gold;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!highlight) {
                      e.target.style.background = 'transparent';
                      e.target.style.color = var_ink;
                    }
                  }}
                >
                  {cta} →
                </button>
              </div>
            )
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: var_muted,
              letterSpacing: '0.1em',
            }}
          >
            No credit card required · Cancel anytime · Full refund if you don't
            love it in 30 days
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ariana M.',
      role: 'Entrepreneur',
      goal: 'Launched my skincare brand',
      text: "I've tried every goal app. Manifest is the first one I actually use daily. The AI coach called me out when I was making excuses. I launched my brand 3 weeks ahead of schedule.",
      stars: 5,
    },
    {
      name: 'James T.',
      role: 'Software Engineer',
      goal: 'Ran first marathon',
      text: "The vision art is on my wall. Every morning I see it. It's not cheesy — it's genuinely beautiful and it reminds me who I'm becoming. Crossed the finish line in 3:52.",
      stars: 5,
    },
    {
      name: 'Sofia R.',
      role: 'Teacher',
      goal: 'Wrote and published a novel',
      text: "I told the coach I hadn't written in 2 weeks. It didn't coddle me — it asked 'What are you actually afraid of?' That one question unlocked everything.",
      stars: 5,
    },
    {
      name: 'Marcus L.',
      role: 'Financial Advisor',
      goal: 'Saved first $50k',
      text: "The weekly AI reports showed me patterns I couldn't see. I was sabotaging myself every time I hit a milestone. Manifest caught it. I hit my goal 4 months early.",
      stars: 5,
    },
    {
      name: 'Priya K.',
      role: 'Designer',
      goal: 'Quit job, went freelance',
      text: 'My Goal Circle was everything. 4 strangers who became accountability partners. We still meet weekly even after hitting our goals.',
      stars: 5,
    },
    {
      name: 'Tyler W.',
      role: 'Athlete',
      goal: 'Lost 40 lbs, kept it off',
      text: 'Not one day did I feel alone in this. The streak system messed with my psychology in the best way. I was NOT breaking that chain.',
      stars: 5,
    },
  ];

  return (
    <section
      id="stories"
      style={{
        padding: '120px 40px',
        background: var_paper,
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: 80,
            marginBottom: 80,
          }}
        >
          <div>
            <div className="section-label">Real Stories</div>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(40px, 4vw, 56px)' }}
            >
              Goals that
              <br />
              <span className="gold-text">became real</span>
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 40 }}>
            {[
              ['12,847', 'Goals Created'],
              ['94%', 'Report Progress'],
              ['4.9 / 5', 'Avg Rating'],
            ].map(([val, label]) => (
              <div
                key={label}
                style={{ borderLeft: `2px solid ${var_gold}`, paddingLeft: 20 }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 40,
                    fontWeight: 300,
                    color: var_ink,
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: '0.15em',
                    color: var_muted,
                    textTransform: 'uppercase',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
          }}
        >
          {testimonials.map(({ name, role, goal, text, stars }) => (
            <div
              key={name}
              style={{
                background: 'white',
                padding: 36,
                border: `1px solid ${var_border}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = var_gold;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow =
                  '0 12px 40px rgba(201,168,76,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = var_border;
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                {[...Array(stars)].map((_, i) => (
                  <Icon key={i} name="star" size={14} color={var_gold} />
                ))}
              </div>
              <div
                className="tag"
                style={{
                  marginBottom: 16,
                  color: var_gold,
                  borderColor: 'rgba(201,168,76,0.3)',
                }}
              >
                {goal}
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  lineHeight: 1.6,
                  marginBottom: 24,
                  color: var_ink,
                }}
              >
                "{text}"
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  borderTop: `1px solid ${var_border}`,
                  paddingTop: 20,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: `linear-gradient(135deg, ${var_gold}, #8b6914)`,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    color: 'white',
                    fontSize: 16,
                  }}
                >
                  {name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{name}</div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      letterSpacing: '0.1em',
                      color: var_muted,
                      textTransform: 'uppercase',
                    }}
                  >
                    {role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── ONBOARDING MODAL ─────────────────────────────────────────────────────────
const OnboardingModal = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '',
    email: '',
    goal: '',
    category: '',
    timeline: '',
    why: '',
    obstacles: '',
    aesthetic: '',
    commitment: '',
  });
  const [generating, setGenerating] = useState(false);
  const [generatedArt, setGeneratedArt] = useState(null);
  const [coachMessage, setCoachMessage] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const categories = [
    'Career & Business',
    'Health & Fitness',
    'Financial Freedom',
    'Relationships & Love',
    'Creative Pursuits',
    'Personal Growth',
    'Travel & Adventure',
    'Education & Skills',
  ];
  const timelines = [
    '30 days',
    '60 days',
    '90 days',
    '6 months',
    '1 year',
    '2+ years',
  ];
  const aesthetics = [
    { label: 'Minimal & Clean', desc: 'White space, simple lines', emoji: '◻' },
    { label: 'Bold & Dark', desc: 'Dramatic, moody, powerful', emoji: '◼' },
    { label: 'Warm & Natural', desc: 'Earth tones, organic', emoji: '🌿' },
    { label: 'Vibrant & Energetic', desc: 'Color, motion, life', emoji: '⚡' },
  ];

  const steps = [
    { title: 'Welcome to Manifest', subtitle: "Let's start with you" },
    {
      title: "What's your goal?",
      subtitle: 'Be specific. Specific goals get done.',
    },
    {
      title: 'Your why matters most',
      subtitle: 'This is what carries you through hard days',
    },
    {
      title: 'Your vision aesthetic',
      subtitle: 'How should your goal art feel?',
    },
    { title: 'Your commitment', subtitle: 'We hold you accountable to this' },
    { title: 'Your Manifest is being created', subtitle: '' },
  ];

  const generateManifest = async () => {
    setGenerating(true);
    setStep(5);
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are the Manifest app's goal creation AI. When given someone's goal details, respond with ONLY a valid JSON object (no markdown, no backticks, no preamble) in this exact shape:
{
  "artTitle": "a poetic 3-5 word title for their vision art",
  "artDescription": "a vivid 2-sentence description of what their personalized vision art looks like — be specific, beautiful, and tied to their goal and aesthetic preference",
  "affirmation": "a powerful first-person present-tense affirmation (1 sentence) tied to their specific goal",
  "milestone30": "specific first 30-day milestone",
  "milestone60": "specific 60-day milestone",
  "milestone90": "specific 90-day milestone",
  "coachOpening": "a warm, direct, specific coaching message (2-3 sentences) welcoming them to Manifest and acknowledging their specific goal and why",
  "dailyAction": "one specific action they should take TODAY to start"
}`,
          messages: [
            {
              role: 'user',
              content: `Name: ${data.name}, Goal: ${data.goal}, Category: ${data.category}, Timeline: ${data.timeline}, Why: ${data.why}, Obstacles: ${data.obstacles}, Aesthetic: ${data.aesthetic}, Daily commitment: ${data.commitment}`,
            },
          ],
        }),
      });
      const result = await response.json();
      const raw = result.content?.find((b) => b.type === 'text')?.text || '{}';
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setGeneratedArt(parsed);
      setCoachMessage(parsed.coachOpening);
    } catch {
      setGeneratedArt({
        artTitle: 'The Vision Awakens',
        artDescription:
          "A sweeping landscape at golden hour — your path stretching forward into a world you've built. Every element tied to your specific goal, rendered in your chosen aesthetic.",
        affirmation: `I am fully committed to ${
          data.goal || 'my goal'
        } and I take action every single day.`,
        milestone30:
          'Complete your first major milestone and track 30 consecutive check-ins',
        milestone60:
          'Hit the halfway point with measurable results and a refined strategy',
        milestone90:
          'Be 75% through your goal with undeniable momentum and proof',
        coachOpening: `Welcome, ${
          data.name || 'friend'
        }. You've just taken the most important step — declaring your goal. The difference between dreaming and achieving is what we're building right now together.`,
        dailyAction:
          "Write down your goal by hand and put it somewhere you'll see it tonight.",
      });
    }
    setGenerating(false);
  };

  const isStepValid = () => {
    if (step === 0) return data.name.trim() && data.email.trim();
    if (step === 1) return data.goal.trim() && data.category && data.timeline;
    if (step === 2) return data.why.trim();
    if (step === 3) return data.aesthetic;
    if (step === 4) return data.commitment.trim();
    return true;
  };

  const next = () => {
    if (!isStepValid()) {
      showToast('Please complete all fields');
      return;
    }
    if (step === 4) {
      generateManifest();
    } else setStep((s) => s + 1);
  };

  const artColors = {
    'Minimal & Clean': ['#f5f5f5', '#e0e0e0', '#bdbdbd'],
    'Bold & Dark': ['#1a1a2e', '#16213e', '#0f3460'],
    'Warm & Natural': ['#f5e6d3', '#d4a574', '#8b6914'],
    'Vibrant & Energetic': ['#ff6b6b', '#feca57', '#48dbfb'],
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: var_cream,
          width: '100%',
          maxWidth: 680,
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          animation: 'fadeUp 0.4s ease',
        }}
      >
        {/* Progress bar */}
        <div
          style={{
            height: 3,
            background: 'rgba(201,168,76,0.2)',
            position: 'relative',
          }}
        >
          <div
            style={{
              height: '100%',
              background: var_gold,
              width: `${(step / 5) * 100}%`,
              transition: 'width 0.5s ease',
            }}
          />
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <Icon name="close" size={20} color={var_muted} />
        </button>

        <div style={{ padding: '48px 56px' }}>
          {step < 5 && (
            <>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  letterSpacing: '0.3em',
                  color: var_gold,
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}
              >
                Step {step + 1} of 5
              </div>
              <h2
                className="display-heading"
                style={{ fontSize: 36, marginBottom: 8 }}
              >
                {steps[step].title}
              </h2>
              <p style={{ color: var_muted, marginBottom: 40, fontSize: 15 }}>
                {steps[step].subtitle}
              </p>
            </>
          )}

          {/* STEP 0: Name + Email */}
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Your Name
                </label>
                <input
                  value={data.name}
                  onChange={(e) =>
                    setData((d) => ({ ...d, name: e.target.value }))
                  }
                  placeholder="First name is fine"
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) =>
                    setData((d) => ({ ...d, email: e.target.value }))
                  }
                  placeholder="where we'll send your vision art"
                />
              </div>
              <p
                style={{ fontSize: 12, color: var_muted, fontStyle: 'italic' }}
              >
                No spam. Ever. We only send things that matter to your goal.
              </p>
            </div>
          )}

          {/* STEP 1: Goal */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Your Goal — Be Specific
                </label>
                <textarea
                  value={data.goal}
                  onChange={(e) =>
                    setData((d) => ({ ...d, goal: e.target.value }))
                  }
                  placeholder="e.g. Launch my sustainable clothing brand and make $10,000 in first 3 months"
                  rows={3}
                  style={{ resize: 'vertical' }}
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 12,
                  }}
                >
                  Category
                </label>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 8,
                  }}
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setData((d) => ({ ...d, category: cat }))}
                      style={{
                        padding: '12px',
                        background: data.category === cat ? var_ink : 'white',
                        color: data.category === cat ? var_gold : var_ink,
                        border: `1px solid ${
                          data.category === cat ? var_ink : var_border
                        }`,
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        fontSize: 13,
                        transition: 'all 0.2s',
                        textAlign: 'left',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 12,
                  }}
                >
                  Timeline
                </label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {timelines.map((t) => (
                    <button
                      key={t}
                      onClick={() => setData((d) => ({ ...d, timeline: t }))}
                      style={{
                        padding: '10px 18px',
                        background: data.timeline === t ? var_gold : 'white',
                        color: data.timeline === t ? var_ink : var_ink,
                        border: `1px solid ${
                          data.timeline === t ? var_gold : var_border
                        }`,
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        letterSpacing: '0.1em',
                        transition: 'all 0.2s',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Why */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Why does this goal matter to you?
                </label>
                <textarea
                  value={data.why}
                  onChange={(e) =>
                    setData((d) => ({ ...d, why: e.target.value }))
                  }
                  placeholder="Go deep. What does achieving this mean for your life? Who does it make you? What changes?"
                  rows={4}
                  style={{ resize: 'vertical' }}
                />
                <p
                  style={{
                    fontSize: 12,
                    color: var_muted,
                    marginTop: 8,
                    fontStyle: 'italic',
                  }}
                >
                  This becomes the soul of your AI coaching. The more honest you
                  are, the more powerful the coaching.
                </p>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  What's stopped you before? (optional)
                </label>
                <textarea
                  value={data.obstacles}
                  onChange={(e) =>
                    setData((d) => ({ ...d, obstacles: e.target.value }))
                  }
                  placeholder="Be honest. Fear? Time? Confidence? Knowing your blocks helps us help you through them."
                  rows={3}
                  style={{ resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {/* STEP 3: Aesthetic */}
          {step === 3 && (
            <div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 16,
                }}
              >
                {aesthetics.map(({ label, desc, emoji }) => (
                  <button
                    key={label}
                    onClick={() => setData((d) => ({ ...d, aesthetic: label }))}
                    style={{
                      padding: 24,
                      background: data.aesthetic === label ? var_ink : 'white',
                      border: `2px solid ${
                        data.aesthetic === label ? var_gold : var_border
                      }`,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 12 }}>
                      {emoji}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 18,
                        color: data.aesthetic === label ? 'white' : var_ink,
                        marginBottom: 4,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color:
                          data.aesthetic === label
                            ? 'rgba(255,255,255,0.5)'
                            : var_muted,
                      }}
                    >
                      {desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Commitment */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div
                style={{
                  padding: 24,
                  background: 'rgba(201,168,76,0.06)',
                  border: `1px solid ${var_border}`,
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    lineHeight: 1.5,
                    color: var_ink,
                  }}
                >
                  "I, <strong>{data.name || '_______'}</strong>, commit to{' '}
                  <strong>{data.goal || 'my goal'}</strong> by{' '}
                  <strong>{data.timeline || '_______'}</strong>."
                </p>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: var_muted,
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  What will you do DAILY to make this happen?
                </label>
                <textarea
                  value={data.commitment}
                  onChange={(e) =>
                    setData((d) => ({ ...d, commitment: e.target.value }))
                  }
                  placeholder="e.g. Spend 1 hour every morning working on my business before opening email or social media"
                  rows={3}
                  style={{ resize: 'vertical' }}
                />
              </div>
              <p style={{ fontSize: 13, color: var_muted, lineHeight: 1.6 }}>
                This becomes your daily check-in commitment. Your AI coach will
                hold you to this — gently on good days, firmly on hard ones.
              </p>
            </div>
          )}

          {/* STEP 5: Generated Result */}
          {step === 5 && (
            <div>
              {generating ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      border: `2px solid ${var_border}`,
                      borderTopColor: var_gold,
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 24px',
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 28,
                      marginBottom: 8,
                    }}
                  >
                    Creating your manifest...
                  </h3>
                  <p style={{ color: var_muted }}>
                    Our AI is building your personalized vision system
                  </p>
                </div>
              ) : (
                generatedArt && (
                  <div style={{ animation: 'fadeUp 0.5s ease' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 9,
                        letterSpacing: '0.3em',
                        color: var_gold,
                        textTransform: 'uppercase',
                        marginBottom: 8,
                      }}
                    >
                      Your Manifest is Ready
                    </div>
                    <h2
                      className="display-heading"
                      style={{ fontSize: 36, marginBottom: 32 }}
                    >
                      Welcome, {data.name}. ✦
                    </h2>

                    {/* Art Preview */}
                    <div
                      style={{
                        background: (artColors[data.aesthetic] || [
                          '#1a1a2e',
                          '#16213e',
                          '#0f3460',
                        ])[0],
                        padding: 40,
                        marginBottom: 24,
                        position: 'relative',
                        overflow: 'hidden',
                        minHeight: 200,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          width: 200,
                          height: 200,
                          borderRadius: '50%',
                          background: `radial-gradient(circle, rgba(201,168,76,0.15), transparent)`,
                        }}
                      />
                      <div style={{ position: 'absolute', top: 16, right: 16 }}>
                        <div
                          className="tag"
                          style={{
                            color: 'rgba(201,168,76,0.7)',
                            borderColor: 'rgba(201,168,76,0.3)',
                            fontSize: 8,
                          }}
                        >
                          Vision Art — {data.aesthetic}
                        </div>
                      </div>
                      <div style={{ position: 'relative', zIndex: 1 }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 28,
                            color: 'rgba(255,255,255,0.9)',
                            fontStyle: 'italic',
                            marginBottom: 12,
                          }}
                        >
                          {generatedArt.artTitle}
                        </div>
                        <p
                          style={{
                            color: 'rgba(255,255,255,0.6)',
                            fontSize: 13,
                            lineHeight: 1.6,
                            maxWidth: 400,
                          }}
                        >
                          {generatedArt.artDescription}
                        </p>
                      </div>
                    </div>

                    {/* Affirmation */}
                    <div
                      style={{
                        padding: 20,
                        background: 'rgba(201,168,76,0.08)',
                        border: `1px solid ${var_border}`,
                        marginBottom: 24,
                        fontFamily: 'var(--font-display)',
                        fontSize: 18,
                        fontStyle: 'italic',
                        lineHeight: 1.5,
                      }}
                    >
                      "{generatedArt.affirmation}"
                    </div>

                    {/* Milestones */}
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: var_muted,
                          marginBottom: 12,
                        }}
                      >
                        Your Roadmap
                      </div>
                      {[
                        ['30 Days', generatedArt.milestone30],
                        ['60 Days', generatedArt.milestone60],
                        ['90 Days', generatedArt.milestone90],
                      ].map(([time, milestone]) => (
                        <div
                          key={time}
                          style={{
                            display: 'flex',
                            gap: 16,
                            padding: '12px 0',
                            borderBottom: `1px solid ${var_border}`,
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 10,
                              color: var_gold,
                              width: 60,
                              flexShrink: 0,
                            }}
                          >
                            {time}
                          </div>
                          <div style={{ fontSize: 14, color: var_ink }}>
                            {milestone}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Coach message */}
                    <div
                      style={{
                        padding: 24,
                        background: var_ink,
                        marginBottom: 32,
                      }}
                    >
                      <div
                        style={{ display: 'flex', gap: 12, marginBottom: 12 }}
                      >
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            background: var_gold,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Icon name="sparkle" size={14} color={var_ink} />
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 9,
                            letterSpacing: '0.15em',
                            color: 'rgba(255,255,255,0.4)',
                            textTransform: 'uppercase',
                            paddingTop: 10,
                          }}
                        >
                          Your Manifest Coach
                        </div>
                      </div>
                      <p
                        style={{
                          color: 'rgba(255,255,255,0.85)',
                          lineHeight: 1.7,
                          fontSize: 15,
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                        }}
                      >
                        "{generatedArt.coachOpening}"
                      </p>
                      <div
                        style={{
                          marginTop: 16,
                          padding: '12px 16px',
                          background: 'rgba(201,168,76,0.1)',
                          border: `1px solid rgba(201,168,76,0.2)`,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 9,
                            letterSpacing: '0.1em',
                            color: var_gold,
                            textTransform: 'uppercase',
                          }}
                        >
                          Today's Action:{' '}
                        </span>
                        <span
                          style={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 13,
                          }}
                        >
                          {generatedArt.dailyAction}
                        </span>
                      </div>
                    </div>

                    <button
                      className="btn-gold"
                      onClick={() => {
                        showToast(
                          '🎉 Check your email — your Vision Art is on its way!'
                        );
                        setTimeout(onClose, 2000);
                      }}
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        fontSize: 12,
                      }}
                    >
                      <Icon name="sparkle" size={14} />
                      <span>Activate My Manifest — Start Free</span>
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          {step < 5 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 40,
              }}
            >
              {step > 0 ? (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="btn-ghost"
                  style={{ padding: '12px 24px', fontSize: 10 }}
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}
              <button
                onClick={next}
                className="btn-gold"
                style={{ padding: '14px 32px' }}
              >
                <span>{step === 4 ? 'Create My Manifest' : 'Continue'}</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

// ─── CTA SECTION ─────────────────────────────────────────────────────────────
const CTASection = ({ onCTA }) => (
  <section
    style={{
      padding: '140px 40px',
      background: var_ink,
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 800,
        height: 800,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        maxWidth: 800,
        margin: '0 auto',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        className="section-label"
        style={{ color: var_gold, justifyContent: 'center' }}
      >
        Begin Today
      </div>
      <h2
        className="display-heading"
        style={{
          fontSize: 'clamp(48px, 6vw, 88px)',
          color: 'white',
          marginBottom: 24,
        }}
      >
        Your future self
        <br />
        is <em style={{ color: var_gold, fontStyle: 'italic' }}>waiting.</em>
      </h2>
      <p
        style={{
          color: 'rgba(255,255,255,0.5)',
          fontSize: 18,
          lineHeight: 1.7,
          marginBottom: 56,
          maxWidth: 500,
          margin: '0 auto 56px',
        }}
      >
        The only difference between the life you have and the life you want is a
        system that makes your vision impossible to ignore.
      </p>
      <button
        className="btn-gold"
        onClick={onCTA}
        style={{ padding: '20px 48px', fontSize: 12 }}
      >
        <Icon name="sparkle" size={16} />
        <span>Create My Vision — It's Free</span>
      </button>
      <p
        style={{
          color: 'rgba(255,255,255,0.25)',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.15em',
          marginTop: 24,
        }}
      >
        FREE TO START · NO CARD REQUIRED · TAKES 5 MINUTES
      </p>
    </div>
  </section>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = ({ onCTA }) => (
  <footer
    style={{
      background: '#080808',
      padding: '80px 40px 40px',
      borderTop: `1px solid rgba(201,168,76,0.1)`,
    }}
  >
    <div style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: 60,
          marginBottom: 60,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              fontWeight: 400,
              color: 'white',
              marginBottom: 16,
            }}
          >
            manifest<span style={{ color: var_gold }}>.</span>
          </div>
          <p
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: 14,
              lineHeight: 1.7,
              maxWidth: 280,
              marginBottom: 24,
            }}
          >
            The world's most powerful goal visualization and accountability
            system. Not a vision board — a manifestation engine.
          </p>
          <button
            className="btn-gold"
            onClick={onCTA}
            style={{ padding: '12px 24px', fontSize: 10 }}
          >
            Start Free →
          </button>
        </div>
        {[
          {
            title: 'Product',
            links: [
              'How It Works',
              'AI Coach',
              'Vision Art',
              'Pricing',
              'Goal Circles',
              'Print Shop',
            ],
          },
          {
            title: 'Company',
            links: ['About', 'Blog', 'Careers', 'Press', 'Contact', 'Privacy'],
          },
          {
            title: 'Support',
            links: [
              'Help Center',
              'Community',
              'API Docs',
              'Affiliates',
              'Terms',
              'Refunds',
            ],
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: '0.25em',
                color: var_gold,
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              {title}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: 'rgba(255,255,255,0.4)',
                    fontSize: 13,
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.color = 'rgba(255,255,255,0.8)')
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.color = 'rgba(255,255,255,0.4)')
                  }
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="divider"
        style={{ background: 'rgba(255,255,255,0.06)', marginBottom: 32 }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.1em',
          }}
        >
          © 2026 Manifest. All rights reserved.
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.1em',
          }}
        >
          BUILT WITH PURPOSE · POWERED BY AI · MADE FOR ACTION
        </div>
      </div>
    </div>
  </footer>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <>
      <GlobalStyle />
      <div className="grain-overlay" />
      <Nav onCTA={() => setShowOnboarding(true)} />

      <main>
        <Hero onCTA={() => setShowOnboarding(true)} />
        <TickerSection />
        <HowItWorks />
        <AICoachDemo />
        <FeaturesGrid />
        <Testimonials />
        <Pricing onCTA={() => setShowOnboarding(true)} />
        <CTASection onCTA={() => setShowOnboarding(true)} />
      </main>

      <Footer onCTA={() => setShowOnboarding(true)} />

      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </>
  );
}
