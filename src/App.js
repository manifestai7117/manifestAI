import React, { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #111111;
      --white: #ffffff;
      --off: #f8f7f5;
      --off2: #f2f0ec;
      --gold: #b8922a;
      --gold-bg: #faf3e0;
      --muted: #666666;
      --border: #e8e8e8;
      --border2: #d0d0d0;
      --serif: 'Instrument Serif', Georgia, serif;
      --sans: 'DM Sans', system-ui, sans-serif;
      --mono: 'JetBrains Mono', monospace;
      --radius: 12px;
      --radius-lg: 18px;
    }

    html { scroll-behavior: smooth; }
    body { font-family: var(--sans); background: var(--white); color: var(--ink); line-height: 1.6; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

    @keyframes fadeUp   { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes spin     { to   { transform:rotate(360deg); } }
    @keyframes ticker   { to   { transform:translateX(-50%); } }
    @keyframes bounce   { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.4} }
    @keyframes slideIn  { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }
    @keyframes float    { 0%,100%{transform:translateY(0) rotate(var(--r,0deg))} 50%{transform:translateY(-8px) rotate(var(--r,0deg))} }

    .au  { animation: fadeUp .65s ease both; }
    .au1 { animation: fadeUp .65s .1s ease both; }
    .au2 { animation: fadeUp .65s .2s ease both; }
    .au3 { animation: fadeUp .65s .3s ease both; }
    .au4 { animation: fadeUp .65s .4s ease both; }

    /* BUTTONS */
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:10px 22px; font-size:13px; font-weight:500; font-family:var(--sans); border-radius:var(--radius); cursor:pointer; transition:all .18s; border:none; white-space:nowrap; }
    .btn-dark  { background:var(--ink); color:var(--white); }
    .btn-dark:hover  { background:#2a2a2a; transform:translateY(-1px); }
    .btn-outline { background:transparent; border:1px solid var(--border2); color:var(--ink); }
    .btn-outline:hover { border-color:var(--ink); background:var(--off); }
    .btn-gold  { background:var(--gold); color:var(--white); }
    .btn-gold:hover  { background:#9a7820; transform:translateY(-1px); }
    .btn-ghost { background:transparent; color:rgba(255,255,255,.7); border:1px solid rgba(255,255,255,.2); }
    .btn-ghost:hover { background:rgba(255,255,255,.08); color:white; }
    .btn-lg { padding:13px 30px; font-size:15px; border-radius:14px; }
    .btn-sm { padding:7px 16px; font-size:12px; border-radius:8px; }
    .btn:disabled { opacity:.5; cursor:not-allowed; transform:none !important; }
    .btn-full { width:100%; }

    /* INPUTS */
    .inp { width:100%; padding:11px 14px; border:1px solid var(--border); border-radius:var(--radius); font-size:14px; font-family:var(--sans); color:var(--ink); background:var(--white); outline:none; transition:border-color .15s; }
    .inp:focus { border-color:var(--ink); }
    textarea.inp { resize:vertical; min-height:80px; }

    /* CHIPS */
    .chip { display:inline-flex; align-items:center; padding:8px 16px; border:1px solid var(--border); border-radius:20px; font-size:13px; cursor:pointer; transition:all .15s; background:var(--white); color:var(--ink); }
    .chip.sel { background:var(--ink); color:var(--white); border-color:var(--ink); }
    .chip:not(.sel):hover { border-color:var(--border2); background:var(--off); }
    .chips { display:flex; flex-wrap:wrap; gap:8px; }

    /* CARDS */
    .card { background:var(--white); border:1px solid var(--border); border-radius:var(--radius-lg); padding:24px; transition:all .2s; }
    .card:hover { border-color:var(--border2); box-shadow:0 4px 24px rgba(0,0,0,.06); }

    /* MODAL */
    .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.55); z-index:200; display:flex; align-items:center; justify-content:center; padding:20px; animation:fadeIn .2s ease; backdrop-filter:blur(4px); overflow-y:auto; }
    .modal-box { background:var(--white); border-radius:20px; width:100%; max-width:460px; overflow:hidden; animation:fadeUp .3s ease; position:relative; }
    .modal-box-wide { max-width:680px; }
    .modal-close { position:absolute; top:14px; right:14px; background:var(--off); border:none; border-radius:8px; width:32px; height:32px; display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:18px; color:var(--muted); transition:all .15s; z-index:10; }
    .modal-close:hover { background:var(--off2); color:var(--ink); }

    /* TOAST */
    .toast { position:fixed; bottom:24px; right:24px; z-index:500; background:var(--ink); color:var(--white); padding:13px 20px; border-radius:12px; font-size:13px; animation:slideIn .3s ease; border-left:3px solid var(--gold); max-width:320px; }

    /* DASHBOARD */
    .dashboard { min-height:100vh; background:var(--off); }
    .dash-sidebar { width:240px; background:var(--white); border-right:1px solid var(--border); min-height:100vh; padding:24px 16px; display:flex; flex-direction:column; position:fixed; top:0; left:0; }
    .dash-main { margin-left:240px; padding:32px; min-height:100vh; }
    .dash-nav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:10px; font-size:14px; cursor:pointer; transition:all .15s; color:var(--muted); margin-bottom:2px; border:none; background:none; width:100%; text-align:left; font-family:var(--sans); }
    .dash-nav-item:hover { background:var(--off); color:var(--ink); }
    .dash-nav-item.active { background:var(--ink); color:var(--white); }
    .dash-nav-item svg { flex-shrink:0; }
    .dash-section-title { font-family:var(--serif); font-size:28px; margin-bottom:6px; }
    .dash-section-sub { font-size:14px; color:var(--muted); margin-bottom:28px; }
    .stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:28px; }
    .stat-card { background:var(--white); border:1px solid var(--border); border-radius:var(--radius-lg); padding:20px; }
    .stat-val { font-family:var(--serif); font-size:32px; line-height:1; margin-bottom:4px; }
    .stat-lbl { font-size:12px; color:var(--muted); font-weight:500; }
    .progress-bar { height:6px; background:var(--off2); border-radius:3px; overflow:hidden; }
    .progress-fill { height:100%; background:var(--gold); border-radius:3px; transition:width .6s ease; }
    .badge { display:inline-flex; align-items:center; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:500; }
    .badge-gold { background:var(--gold-bg); color:var(--gold); }
    .badge-green { background:#e8f5e9; color:#2e7d32; }
    .badge-gray  { background:var(--off2); color:var(--muted); }

    /* NAV */
    .nav { position:sticky; top:0; z-index:100; display:flex; align-items:center; justify-content:space-between; padding:0 48px; height:64px; background:rgba(255,255,255,.96); border-bottom:1px solid var(--border); backdrop-filter:blur(10px); }
    .logo { font-family:var(--serif); font-size:22px; letter-spacing:-.01em; cursor:pointer; }
    .logo span { color:var(--gold); }
    .nav-links { display:flex; gap:28px; }
    .nav-link { font-size:13px; color:var(--muted); text-decoration:none; cursor:pointer; transition:color .15s; background:none; border:none; font-family:var(--sans); }
    .nav-link:hover { color:var(--ink); }

    /* SECTIONS */
    .section { padding:96px 48px; }
    .section-off { background:var(--off); }
    .container { max-width:1240px; margin:0 auto; }
    .eyebrow { font-size:11px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:var(--gold); margin-bottom:12px; }
    .display { font-family:var(--serif); font-size:clamp(36px,4vw,56px); line-height:1.08; letter-spacing:-.02em; }
    .display em { font-style:italic; color:var(--gold); }
    .section-sub { font-size:16px; color:var(--muted); line-height:1.75; max-width:500px; }

    /* HERO */
    .hero { display:grid; grid-template-columns:1fr 1fr; min-height:calc(100vh - 64px); max-width:1240px; margin:0 auto; }
    .hero-left { display:flex; flex-direction:column; justify-content:center; padding:60px 64px 60px 48px; border-right:1px solid var(--border); }
    .hero-right { display:flex; align-items:center; justify-content:center; padding:48px; overflow:hidden; position:relative; }
    .photo-stack { position:relative; width:380px; height:480px; flex-shrink:0; }
    .pcard { position:absolute; border-radius:16px; overflow:hidden; box-shadow:0 12px 40px rgba(0,0,0,.12); }
    .pcard img { width:100%; height:100%; object-fit:cover; display:block; }
    .pcard-label { position:absolute; bottom:12px; left:12px; right:12px; background:rgba(255,255,255,.93); backdrop-filter:blur(8px); border-radius:10px; padding:10px 13px; }
    .pcard-name { font-size:13px; font-weight:500; }
    .pcard-goal { font-size:11px; color:var(--muted); }
    .pcard-badge { font-size:10px; font-weight:500; color:var(--gold); background:var(--gold-bg); padding:2px 8px; border-radius:20px; display:inline-block; margin-top:4px; }
    .avatars { display:flex; }
    .av-sm { width:30px; height:30px; border-radius:50%; border:2px solid var(--white); overflow:hidden; margin-left:-7px; flex-shrink:0; }
    .av-sm:first-child { margin-left:0; }
    .av-sm img { width:100%; height:100%; object-fit:cover; }

    /* TICKER */
    .ticker-wrap { background:var(--ink); overflow:hidden; padding:10px 0; }
    .ticker-inner { display:inline-flex; white-space:nowrap; animation:ticker 32s linear infinite; }
    .t-item { font-size:11px; letter-spacing:.16em; color:rgba(255,255,255,.4); padding:0 22px; text-transform:uppercase; font-family:var(--mono); }
    .t-dot { color:var(--gold); }

    /* HOW IT WORKS */
    .how-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1px; background:var(--border); border:1px solid var(--border); border-radius:var(--radius-lg); overflow:hidden; margin-top:56px; }
    .how-cell { background:var(--white); padding:40px; transition:background .2s; }
    .how-cell:hover { background:var(--off); }
    .how-num { font-family:var(--serif); font-size:52px; color:var(--gold-bg); line-height:1; margin-bottom:14px; }
    .how-title { font-size:17px; font-weight:500; margin-bottom:8px; }
    .how-desc { font-size:14px; color:var(--muted); line-height:1.72; }

    /* STORIES */
    .story-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:56px; }
    .story-card { border:1px solid var(--border); border-radius:var(--radius-lg); overflow:hidden; transition:all .2s; }
    .story-card:hover { transform:translateY(-3px); box-shadow:0 8px 32px rgba(0,0,0,.08); border-color:var(--border2); }
    .story-img { height:190px; overflow:hidden; background:var(--off2); }
    .story-img img { width:100%; height:100%; object-fit:cover; transition:transform .4s; }
    .story-card:hover .story-img img { transform:scale(1.05); }
    .story-body { padding:20px; }
    .story-quote { font-family:var(--serif); font-style:italic; font-size:15px; line-height:1.65; margin-bottom:14px; }
    .story-author { display:flex; align-items:center; gap:10px; border-top:1px solid var(--border); padding-top:14px; }
    .story-av { width:34px; height:34px; border-radius:50%; overflow:hidden; flex-shrink:0; background:var(--off2); }
    .story-av img { width:100%; height:100%; object-fit:cover; }

    /* GOAL CIRCLES */
    .circles-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:56px; }
    .circle-card { border:1px solid var(--border); border-radius:var(--radius-lg); padding:24px; transition:all .2s; cursor:pointer; }
    .circle-card:hover { border-color:var(--gold); transform:translateY(-2px); }
    .circle-members { display:flex; margin-bottom:12px; }
    .circle-av { width:32px; height:32px; border-radius:50%; border:2px solid var(--white); overflow:hidden; margin-left:-8px; background:var(--off2); }
    .circle-av:first-child { margin-left:0; }
    .circle-av img { width:100%; height:100%; object-fit:cover; }

    /* CHAT */
    .chat-wrap { background:#0f0f0f; border-radius:var(--radius-lg); overflow:hidden; }
    .chat-hdr { padding:14px 18px; border-bottom:1px solid #1f1f1f; display:flex; align-items:center; gap:10px; }
    .chat-av-coach { width:34px; height:34px; border-radius:50%; background:var(--gold); display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:500; color:var(--white); flex-shrink:0; }
    .chat-msgs { height:280px; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:10px; }
    .chat-msgs::-webkit-scrollbar { width:2px; }
    .chat-msgs::-webkit-scrollbar-thumb { background:#333; }
    .msg { max-width:86%; padding:10px 14px; font-size:13px; line-height:1.58; animation:fadeUp .25s ease; border-radius:4px 12px 12px 12px; }
    .msg-ai { background:#1e1e1e; color:rgba(255,255,255,.82); align-self:flex-start; }
    .msg-user { background:var(--gold); color:var(--white); border-radius:12px 4px 12px 12px; align-self:flex-end; }
    .typing-dots { display:flex; gap:4px; padding:10px 14px; background:#1e1e1e; border-radius:4px 12px 12px 12px; width:fit-content; }
    .typing-dots span { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.35); animation:bounce 1.2s infinite; }
    .chat-input-row { display:flex; border-top:1px solid #1f1f1f; }
    .chat-inp { flex:1; background:transparent; border:none; color:var(--white); font-size:13px; padding:13px 16px; font-family:var(--sans); outline:none; }
    .chat-inp::placeholder { color:#444; }
    .chat-send { background:var(--gold); border:none; padding:12px 16px; cursor:pointer; transition:background .15s; }
    .chat-send:hover { background:#9a7820; }
    .chat-send:disabled { opacity:.5; cursor:not-allowed; }

    /* PRICING */
    .pricing-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:56px; max-width:900px; margin-left:auto; margin-right:auto; }
    .p-card { border:1px solid var(--border); border-radius:var(--radius-lg); padding:32px; position:relative; transition:all .2s; }
    .p-card:hover { border-color:var(--border2); }
    .p-card.featured { border:2px solid var(--ink); }
    .p-badge { position:absolute; top:-12px; left:50%; transform:translateX(-50%); background:var(--ink); color:var(--white); font-size:11px; font-weight:500; padding:4px 14px; border-radius:20px; white-space:nowrap; }
    .p-name { font-size:11px; font-weight:500; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); margin-bottom:6px; }
    .p-price { font-family:var(--serif); font-size:52px; line-height:1; margin-bottom:2px; }
    .p-period { font-size:13px; color:var(--muted); margin-bottom:10px; }
    .p-desc { font-size:13px; color:var(--muted); line-height:1.6; margin-bottom:16px; }
    .p-divider { height:1px; background:var(--border); margin:16px 0; }
    .p-feats { display:flex; flex-direction:column; gap:8px; margin-bottom:20px; }
    .p-feat { display:flex; gap:8px; font-size:13px; line-height:1.5; }
    .p-check { color:var(--gold); flex-shrink:0; }

    /* FOOTER */
    .footer { background:var(--ink); padding:72px 48px 36px; }
    .footer-grid { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:48px; max-width:1240px; margin:0 auto 48px; }
    .footer-logo { font-family:var(--serif); font-size:22px; color:var(--white); margin-bottom:10px; }
    .footer-logo span { color:var(--gold); }
    .footer-tagline { font-size:13px; color:rgba(255,255,255,.4); line-height:1.7; max-width:240px; margin-bottom:20px; }
    .footer-col-title { font-size:10px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:rgba(255,255,255,.3); margin-bottom:14px; }
    .footer-link { display:block; font-size:13px; color:rgba(255,255,255,.4); text-decoration:none; margin-bottom:8px; transition:color .15s; cursor:pointer; }
    .footer-link:hover { color:rgba(255,255,255,.8); }
    .footer-bottom { border-top:1px solid rgba(255,255,255,.08); padding-top:24px; max-width:1240px; margin:0 auto; display:flex; justify-content:space-between; font-size:12px; color:rgba(255,255,255,.25); }

    /* ONBOARDING */
    .ob-prog { height:2px; background:var(--border); }
    .ob-bar { height:100%; background:var(--gold); transition:width .4s ease; }
    .ob-body { padding:36px 40px; }
    .ob-step-lbl { font-size:10px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:var(--gold); margin-bottom:6px; }
    .ob-title { font-family:var(--serif); font-size:28px; margin-bottom:6px; }
    .ob-sub { font-size:14px; color:var(--muted); margin-bottom:24px; line-height:1.6; }
    .ob-field { margin-bottom:16px; }
    .ob-label { display:block; font-size:12px; font-weight:500; color:var(--muted); margin-bottom:6px; }
    .ob-footer { display:flex; justify-content:space-between; align-items:center; margin-top:24px; padding-top:20px; border-top:1px solid var(--border); }
    .result-art-card { border-radius:14px; overflow:hidden; margin-bottom:16px; min-height:140px; display:flex; align-items:flex-end; position:relative; }
    .result-art-overlay { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-family:var(--serif); font-size:64px; opacity:.1; }
    .result-art-content { position:relative; z-index:1; padding:18px; width:100%; }
    .affirmation-box { background:var(--off); border-left:3px solid var(--gold); padding:14px 16px; border-radius:0 10px 10px 0; font-family:var(--serif); font-style:italic; font-size:15px; line-height:1.6; margin-bottom:14px; color:var(--ink); }
    .milestone-list { border:1px solid var(--border); border-radius:12px; overflow:hidden; margin-bottom:14px; }
    .ms-row { display:flex; gap:16px; padding:11px 16px; border-bottom:1px solid var(--border); font-size:13px; line-height:1.5; }
    .ms-row:last-child { border:none; }
    .ms-time { font-weight:500; color:var(--gold); width:56px; flex-shrink:0; }
    .coach-intro-box { background:var(--ink); border-radius:12px; padding:18px; margin-bottom:18px; }
    .coach-intro-msg { font-family:var(--serif); font-style:italic; font-size:15px; color:rgba(255,255,255,.82); line-height:1.65; margin-bottom:10px; }
    .today-action { background:rgba(255,255,255,.06); border-radius:8px; padding:10px 12px; font-size:12px; color:rgba(255,255,255,.6); }
    .today-action strong { color:rgba(255,255,255,.9); font-weight:500; }

    /* AUTH */
    .auth-tabs { display:flex; border-bottom:1px solid var(--border); }
    .auth-tab { flex:1; padding:16px; font-size:14px; font-weight:500; text-align:center; cursor:pointer; transition:all .15s; border:none; background:transparent; font-family:var(--sans); color:var(--muted); border-bottom:2px solid transparent; }
    .auth-tab.active { color:var(--ink); border-bottom-color:var(--ink); }
    .auth-body { padding:28px; }
    .auth-title { font-family:var(--serif); font-size:26px; margin-bottom:4px; }
    .auth-sub { font-size:13px; color:var(--muted); margin-bottom:22px; }
    .auth-field { margin-bottom:14px; }
    .auth-label { display:block; font-size:12px; font-weight:500; color:var(--muted); margin-bottom:5px; }
    .divider-or { display:flex; align-items:center; gap:12px; margin:16px 0; }
    .divider-or::before,.divider-or::after { content:''; flex:1; height:1px; background:var(--border); }
    .divider-or span { font-size:12px; color:var(--muted); }
    .google-btn { width:100%; display:flex; align-items:center; justify-content:center; gap:9px; padding:11px; border:1px solid var(--border); border-radius:var(--radius); font-size:13px; font-weight:500; cursor:pointer; transition:all .15s; background:var(--white); font-family:var(--sans); color:var(--ink); }
    .google-btn:hover { border-color:var(--border2); background:var(--off); }
    .auth-note { font-size:11px; color:var(--muted); text-align:center; margin-top:14px; line-height:1.6; }
    .auth-note a { color:var(--ink); font-weight:500; cursor:pointer; text-decoration:underline; }

    /* GOAL CIRCLE CHAT */
    .circle-chat { background:var(--white); border:1px solid var(--border); border-radius:var(--radius-lg); overflow:hidden; }
    .circle-chat-hdr { padding:14px 18px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
    .circle-msgs { height:320px; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:12px; }
    .circle-msg { display:flex; gap:10px; }
    .circle-msg-av { width:28px; height:28px; border-radius:50%; background:var(--off2); overflow:hidden; flex-shrink:0; }
    .circle-msg-av img { width:100%; height:100%; object-fit:cover; }
    .circle-msg-body { flex:1; }
    .circle-msg-name { font-size:11px; font-weight:500; color:var(--muted); margin-bottom:3px; }
    .circle-msg-text { font-size:13px; background:var(--off); border-radius:4px 12px 12px 12px; padding:9px 13px; line-height:1.55; display:inline-block; max-width:85%; }
    .circle-msg.mine .circle-msg-body { display:flex; flex-direction:column; align-items:flex-end; }
    .circle-msg.mine .circle-msg-text { background:var(--ink); color:var(--white); border-radius:12px 4px 12px 12px; }
    .circle-input-row { display:flex; gap:0; border-top:1px solid var(--border); }
    .circle-inp { flex:1; border:none; padding:13px 16px; font-size:13px; font-family:var(--sans); outline:none; color:var(--ink); }
    .circle-send { background:var(--ink); border:none; padding:12px 16px; cursor:pointer; transition:background .15s; }
    .circle-send:hover { background:#2a2a2a; }

    /* STREAK CALENDAR */
    .streak-calendar { display:grid; grid-template-columns:repeat(7,1fr); gap:4px; }
    .streak-day { aspect-ratio:1; border-radius:4px; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:500; }
    .streak-day.done { background:var(--gold); color:var(--white); }
    .streak-day.missed { background:var(--off2); color:var(--muted); }
    .streak-day.today { background:var(--ink); color:var(--white); }
    .streak-day.future { background:var(--off); color:var(--border2); }

    /* RESPONSIVE */
    @media (max-width:1024px) {
      .hero { grid-template-columns:1fr; }
      .hero-right { display:none; }
      .stat-grid { grid-template-columns:repeat(2,1fr); }
      .dash-sidebar { display:none; }
      .dash-main { margin-left:0; padding:20px; }
    }
    @media (max-width:768px) {
      .nav { padding:0 20px; }
      .nav-links { display:none; }
      .section { padding:72px 20px; }
      .how-grid,.story-grid,.circles-grid,.pricing-grid,.footer-grid { grid-template-columns:1fr; }
      .hero-left { padding:40px 20px; }
      .ob-body { padding:24px 20px; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const API = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";
const CATS = ["Career & business","Health & fitness","Financial freedom","Relationships","Creative work","Personal growth","Travel & adventure","Learning & skills"];
const TLS  = ["1 month","2 months","3 months","6 months","1 year","2+ years"];
const AES  = [
  { label:"Minimal & clean",   desc:"White space, calm, pure" },
  { label:"Bold & dark",       desc:"Dramatic, powerful, moody" },
  { label:"Warm & natural",    desc:"Earth tones, organic" },
  { label:"Bright & energetic",desc:"Color, movement, alive" },
];
const ART_BG = {
  "Minimal & clean":   { bg:"#e8e5de", fg:"#111" },
  "Bold & dark":       { bg:"#1a1a2e", fg:"rgba(255,255,255,.9)" },
  "Warm & natural":    { bg:"#3d2a1a", fg:"rgba(255,255,255,.9)" },
  "Bright & energetic":{ bg:"#0d2137", fg:"rgba(255,255,255,.9)" },
};
const CIRCLE_DATA = [
  { id:1, name:"Marathon Runners Circle", category:"Health & fitness", members:5, goal:"Sub-4hr marathon", avatars:["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Tomorrow 8am", streak:14 },
  { id:2, name:"First-Time Founders",     category:"Career & business",  members:4, goal:"Launch MVP",      avatars:["https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Friday 6pm", streak:7 },
  { id:3, name:"Financial Freedom Club",  category:"Financial freedom",   members:6, goal:"Save $50k",       avatars:["https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Sunday 7pm", streak:21 },
  { id:4, name:"Creative Writers Cohort", category:"Creative work",       members:5, goal:"Finish novel",    avatars:["https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Wed 9pm", streak:5 },
  { id:5, name:"Weight Loss Warriors",    category:"Health & fitness",    members:6, goal:"Lose 30 lbs",     avatars:["https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Mon 7am", streak:30 },
  { id:6, name:"Career Changers",         category:"Personal growth",     members:4, goal:"New career",      avatars:["https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=face"], nextCheckin:"Thu 8pm", streak:12 },
];

/* ─────────────────────────────────────────────
   CLAUDE API HELPER
───────────────────────────────────────────── */
async function callClaude(messages, systemPrompt, maxTokens = 600) {
  const key = process.env.REACT_APP_ANTHROPIC_KEY || import.meta?.env?.VITE_ANTHROPIC_KEY || "";
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system: systemPrompt, messages }),
  });
  const data = await res.json();
  return data.content?.find(b => b.type === "text")?.text || "";
}

/* ─────────────────────────────────────────────
   TOAST
───────────────────────────────────────────── */
function Toast({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 3500); return () => clearTimeout(t); }, [onDone]);
  return <div className="toast">{msg}</div>;
}

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const Ico = ({ n, s = 16, c = "currentColor" }) => {
  const d = {
    home:    <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    goal:    <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    coach:   <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    circle:  <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    art:     <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
    streak:  <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></>,
    print:   <><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
    send:    <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9"/></>,
    check:   <polyline points="20 6 9 17 4 12"/>,
    x:       <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    logout:  <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    refresh: <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>,
    plus:    <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    calendar:<><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    star:    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/>,
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d[n]}</svg>;
};

/* ─────────────────────────────────────────────
   GOOGLE ICON
───────────────────────────────────────────── */
const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

/* ─────────────────────────────────────────────
   CHAT COMPONENT (reusable)
───────────────────────────────────────────── */
function ChatBox({ systemPrompt, placeholder, dark = true, height = 280 }) {
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hey! I'm your Manifest coach. What goal are you working on right now?" }]);
  const [inp, setInp] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = async () => {
    const txt = inp.trim(); if (!txt || loading) return;
    setInp(""); setLoading(true);
    const next = [...msgs, { role: "user", content: txt }];
    setMsgs(next);
    try {
      const reply = await callClaude(next.map(m => ({ role: m.role, content: m.content })), systemPrompt);
      setMsgs(m => [...m, { role: "assistant", content: reply }]);
    } catch { setMsgs(m => [...m, { role: "assistant", content: "Tell me more — what's on your mind about this goal?" }]); }
    setLoading(false);
  };

  return (
    <div className="chat-wrap" style={dark ? {} : { background: "#fff", border: "1px solid var(--border)" }}>
      <div className="chat-msgs" style={{ height }}>
        {msgs.map((m, i) => <div key={i} className={`msg ${m.role === "user" ? "msg-user" : "msg-ai"}`} style={!dark && m.role === "assistant" ? { background: "var(--off)", color: "var(--ink)" } : {}}>{m.content}</div>)}
        {loading && <div className="typing-dots"><span style={{ animationDelay: "0s" }}/><span style={{ animationDelay: ".2s" }}/><span style={{ animationDelay: ".4s" }}/></div>}
        <div ref={endRef}/>
      </div>
      <div className="chat-input-row" style={!dark ? { borderTop: "1px solid var(--border)" } : {}}>
        <input className="chat-inp" style={!dark ? { color: "var(--ink)" } : {}} value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder={placeholder || "Type a message..."} />
        <button className="chat-send" disabled={loading || !inp.trim()} onClick={send}>
          <Ico n="send" s={15} c="white"/>
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ONBOARDING MODAL
───────────────────────────────────────────── */
function Onboarding({ onClose, onComplete, initialName = "", initialEmail = "" }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: initialName, email: initialEmail, goal: "", category: "", timeline: "", why: "", obstacles: "", aesthetic: "" });
  const [result, setResult] = useState(null);
  const [generating, setGenerating] = useState(false);
  const total = 5;

  const upd = (k, v) => setData(d => ({ ...d, [k]: v }));

  const validate = () => {
    if (step === 0 && (!data.goal.trim() || !data.category)) return "Please describe your goal and pick a category";
    if (step === 1 && !data.timeline) return "Please choose a timeline";
    if (step === 2 && !data.why.trim()) return "Please share your why — it powers your coaching";
    if (step === 3 && !data.aesthetic) return "Please choose a visual style";
    if (step === 4 && (!data.name.trim() || !data.email.trim())) return "Please enter your name and email";
    return null;
  };

  const next = async () => {
    const err = validate(); if (err) { alert(err); return; }
    if (step === 4) { setStep(5); generate(); }
    else setStep(s => s + 1);
  };

  const generate = async () => {
    setGenerating(true);
    try {
      const raw = await callClaude(
        [{ role: "user", content: `Name:${data.name}\nGoal:${data.goal}\nCategory:${data.category}\nTimeline:${data.timeline}\nWhy:${data.why}\nObstacles:${data.obstacles||"none"}\nAesthetic:${data.aesthetic}` }],
        `You are Manifest's AI. Return ONLY raw JSON, no markdown, no backticks:
{"artTitle":"3-5 evocative words","artDesc":"2 vivid sentences describing their vision art tied to their EXACT goal and aesthetic","affirmation":"1 powerful present-tense sentence referencing their SPECIFIC goal (not generic)","m30":"specific 30-day milestone for THIS goal","m60":"specific 60-day milestone","m90":"specific 90-day milestone","coachMsg":"2-3 warm direct sentences about their specific goal and why. Reference actual details.","todayAction":"one concrete action for the next 2 hours specific to their goal"}`,
        1000
      );
      const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
      setResult(parsed);
    } catch {
      setResult({
        artTitle: "The path forward", artDesc: `A ${data.aesthetic} visual built around: ${data.goal}. Every element chosen to remind you of the life you're building.`,
        affirmation: `I am fully committed to ${data.goal} and I act on it every day.`,
        m30: "Establish your daily routine and complete 20 consecutive check-ins",
        m60: "Reach measurable halfway progress with a refined strategy",
        m90: "Stand at 75% completion with undeniable momentum",
        coachMsg: `${data.name}, you just declared a real goal with a real why. Most people never get this specific — that's already the difference.`,
        todayAction: `Block 30 minutes tonight to write the 3 most important first steps toward: "${data.goal}"`
      });
    }
    setGenerating(false);
  };

  const artStyle = ART_BG[data.aesthetic] || ART_BG["Bold & dark"];

  const steps = [
    // Step 0 – Goal
    <div key={0}>
      <div className="ob-step-lbl">Step 1 of 5</div>
      <div className="ob-title">What's your goal?</div>
      <div className="ob-sub">Be specific. A vague goal stays a wish.</div>
      <div className="ob-field">
        <label className="ob-label">Describe your goal clearly</label>
        <textarea className="inp" rows={3} value={data.goal} onChange={e => upd("goal", e.target.value)} placeholder="e.g. Run a marathon under 4 hours in 6 months" />
      </div>
      <div className="ob-field">
        <label className="ob-label">Category</label>
        <div className="chips">{CATS.map(c => <div key={c} className={`chip${data.category === c ? " sel" : ""}`} onClick={() => upd("category", c)}>{c}</div>)}</div>
      </div>
    </div>,
    // Step 1 – Timeline
    <div key={1}>
      <div className="ob-step-lbl">Step 2 of 5</div>
      <div className="ob-title">Your timeline</div>
      <div className="ob-sub">When will this be done?</div>
      <div className="chips">{TLS.map(t => <div key={t} className={`chip${data.timeline === t ? " sel" : ""}`} onClick={() => upd("timeline", t)}>{t}</div>)}</div>
    </div>,
    // Step 2 – Why
    <div key={2}>
      <div className="ob-step-lbl">Step 3 of 5</div>
      <div className="ob-title">Your deeper why</div>
      <div className="ob-sub">This is what carries you through the hard days.</div>
      <div className="ob-field">
        <label className="ob-label">Why does this truly matter to you?</label>
        <textarea className="inp" rows={4} value={data.why} onChange={e => upd("why", e.target.value)} placeholder="What does achieving this change about your life? Who do you become?" />
      </div>
      <div className="ob-field">
        <label className="ob-label">What's stopped you before? (optional)</label>
        <textarea className="inp" rows={2} value={data.obstacles} onChange={e => upd("obstacles", e.target.value)} placeholder="Knowing your patterns helps your coach" />
      </div>
    </div>,
    // Step 3 – Aesthetic
    <div key={3}>
      <div className="ob-step-lbl">Step 4 of 5</div>
      <div className="ob-title">Your visual style</div>
      <div className="ob-sub">Your vision art should feel like you.</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {AES.map(a => (
          <div key={a.label} onClick={() => upd("aesthetic", a.label)} style={{ padding: "16px", border: `2px solid ${data.aesthetic === a.label ? "var(--ink)" : "var(--border)"}`, borderRadius: "12px", cursor: "pointer", background: data.aesthetic === a.label ? "var(--ink)" : "var(--white)", transition: "all .15s" }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: ART_BG[a.label]?.bg, marginBottom: 8 }} />
            <div style={{ fontSize: 13, fontWeight: 500, color: data.aesthetic === a.label ? "white" : "var(--ink)" }}>{a.label}</div>
            <div style={{ fontSize: 11, color: data.aesthetic === a.label ? "rgba(255,255,255,.5)" : "var(--muted)", marginTop: 2 }}>{a.desc}</div>
          </div>
        ))}
      </div>
    </div>,
    // Step 4 – Name/Email
    <div key={4}>
      <div className="ob-step-lbl">Step 5 of 5</div>
      <div className="ob-title">Almost there</div>
      <div className="ob-sub">We'll send your vision art here.</div>
      <div className="ob-field"><label className="ob-label">Your name</label><input className="inp" value={data.name} onChange={e => upd("name", e.target.value)} placeholder="First name" /></div>
      <div className="ob-field"><label className="ob-label">Email address</label><input className="inp" type="email" value={data.email} onChange={e => upd("email", e.target.value)} placeholder="you@example.com" /></div>
    </div>,
    // Step 5 – Generating / Result
    <div key={5}>
      {generating ? (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <div style={{ width: 40, height: 40, border: "2px solid var(--border)", borderTopColor: "var(--gold)", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 18px" }} />
          <div style={{ fontFamily: "var(--serif)", fontSize: 24, marginBottom: 8 }}>Creating your manifest...</div>
          <div style={{ fontSize: 14, color: "var(--muted)" }}>AI is personalizing everything for you</div>
        </div>
      ) : result && (
        <div style={{ animation: "fadeIn .4s ease" }}>
          <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 6 }}>Your manifest is ready</div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 26, marginBottom: 20 }}>Welcome, {data.name}.</div>
          {/* Art Card */}
          <div className="result-art-card" style={{ background: artStyle.bg, minHeight: 140 }}>
            <div className="result-art-overlay" style={{ color: artStyle.fg }}>✦</div>
            <div className="result-art-content" style={{ background: `linear-gradient(to top, ${data.aesthetic === "Minimal & clean" ? "rgba(232,229,222,.95)" : "rgba(0,0,0,.6)"} 0%, transparent 100%)` }}>
              <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 22, color: artStyle.fg, marginBottom: 4 }}>{result.artTitle}</div>
              <div style={{ fontSize: 12, color: data.aesthetic === "Minimal & clean" ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.55)", lineHeight: 1.5 }}>{result.artDesc}</div>
            </div>
          </div>
          <div className="affirmation-box">"{result.affirmation}"</div>
          <div className="milestone-list">
            {[["30 days", result.m30], ["60 days", result.m60], ["90 days", result.m90]].map(([t, v]) => (
              <div className="ms-row" key={t}><div className="ms-time">{t}</div><div>{v}</div></div>
            ))}
          </div>
          <div className="coach-intro-box">
            <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.3)", marginBottom: 8 }}>Your coach</div>
            <div className="coach-intro-msg">"{result.coachMsg}"</div>
            <div className="today-action"><strong>Today: </strong>{result.todayAction}</div>
          </div>
          <button className="btn btn-gold btn-full" onClick={() => onComplete({ ...data, result })}>Activate my manifest →</button>
          <p style={{ textAlign: "center", fontSize: 11, color: "var(--muted)", marginTop: 8 }}>Your vision art will be emailed to {data.email}</p>
        </div>
      )}
    </div>,
  ];

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: 520 }}>
        <button className="modal-close" onClick={onClose}><Ico n="x" s={14}/></button>
        <div className="ob-prog"><div className="ob-bar" style={{ width: `${(step / total) * 100}%` }}/></div>
        <div className="ob-body">
          {steps[step]}
          {step < 5 && (
            <div className="ob-footer">
              {step > 0 ? <button className="btn btn-outline btn-sm" onClick={() => setStep(s => s - 1)}>← Back</button> : <div/>}
              <button className="btn btn-dark btn-sm" onClick={next}>{step === 4 ? "Create my manifest ✦" : "Continue →"}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   AUTH MODAL
───────────────────────────────────────────── */
function AuthModal({ defaultTab = "login", onClose, onAuth }) {
  const [tab, setTab] = useState(defaultTab);
  const [form, setForm] = useState({ name: "", email: "", pass: "" });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (tab === "signup") {
      if (!form.name || !form.email || !form.pass) { alert("Please fill in all fields"); return; }
      onAuth({ name: form.name, email: form.email });
    } else {
      if (!form.email || !form.pass) { alert("Please fill in all fields"); return; }
      onAuth({ name: form.email.split("@")[0], email: form.email });
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}><Ico n="x" s={14}/></button>
        <div className="auth-tabs">
          <button className={`auth-tab${tab === "login" ? " active" : ""}`} onClick={() => setTab("login")}>Sign in</button>
          <button className={`auth-tab${tab === "signup" ? " active" : ""}`} onClick={() => setTab("signup")}>Create account</button>
        </div>
        <div className="auth-body">
          <div className="auth-title">{tab === "login" ? "Welcome back" : "Start your journey"}</div>
          <div className="auth-sub">{tab === "login" ? "Sign in to your Manifest account" : "Free forever. No credit card needed."}</div>
          <button className="google-btn" onClick={() => onAuth({ name: "Google User", email: "user@gmail.com" })}><GoogleIcon /> Continue with Google</button>
          <div className="divider-or"><span>or</span></div>
          {tab === "signup" && (
            <div className="auth-field"><label className="auth-label">Full name</label><input className="inp" value={form.name} onChange={e => upd("name", e.target.value)} placeholder="Your name" /></div>
          )}
          <div className="auth-field"><label className="auth-label">Email</label><input className="inp" type="email" value={form.email} onChange={e => upd("email", e.target.value)} placeholder="you@example.com" /></div>
          <div className="auth-field"><label className="auth-label">Password</label><input className="inp" type="password" value={form.pass} onChange={e => upd("pass", e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && submit()} /></div>
          <button className="btn btn-dark btn-full" style={{ marginTop: 4 }} onClick={submit}>{tab === "login" ? "Sign in" : "Create free account"}</button>
          <div className="auth-note">
            {tab === "login" ? <><a onClick={() => setTab("signup")}>Create account</a> · <span>Forgot password?</span></> : <>Already have an account? <a onClick={() => setTab("login")}>Sign in</a></>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   GOAL CIRCLE CHAT MODAL
───────────────────────────────────────────── */
function CircleModal({ circle, user, onClose }) {
  const [msgs, setMsgs] = useState([
    { name: "Alex K.", role: "member", text: `Just hit day ${circle.streak} of our streak! Who's checking in today?`, av: circle.avatars[0] },
    { name: "Sam R.", role: "member", text: "Checked in ✓ Did 45 min this morning. Feeling strong.", av: circle.avatars[1] },
    { name: "Coach AI", role: "coach", text: `Great consistency everyone. ${circle.goal} is within reach. What's one thing blocking you this week?`, av: null },
  ]);
  const [inp, setInp] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = async () => {
    const txt = inp.trim(); if (!txt || loading) return;
    setInp("");
    const userMsg = { name: user?.name || "You", role: "user", text: txt, av: null };
    setMsgs(m => [...m, userMsg]);
    setLoading(true);
    try {
      const history = [...msgs, userMsg];
      const reply = await callClaude(
        history.filter(m => m.role === "user" || m.role === "coach").map(m => ({ role: m.role === "coach" ? "assistant" : "user", content: m.text })).concat([{ role: "user", content: txt }]),
        `You are the AI coach for "${circle.name}", a goal circle focused on: ${circle.goal}. The group has a ${circle.streak}-day streak. Be encouraging, specific, and brief (1-2 sentences). Reference the group's goal. Celebrate wins. Ask one focused question.`
      );
      setMsgs(m => [...m, { name: "Coach AI", role: "coach", text: reply, av: null }]);
    } catch {
      setMsgs(m => [...m, { name: "Coach AI", role: "coach", text: "Keep going — what did you accomplish today toward your goal?", av: null }]);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box modal-box-wide">
        <button className="modal-close" onClick={onClose}><Ico n="x" s={14}/></button>
        <div style={{ padding: "24px 28px 0" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: 22, marginBottom: 2 }}>{circle.name}</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <span className="badge badge-gold"><Ico n="streak" s={10}/>&nbsp;{circle.streak}-day streak</span>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{circle.members} members · Goal: {circle.goal}</span>
          </div>
        </div>
        <div className="circle-chat">
          <div className="circle-msgs">
            {msgs.map((m, i) => (
              <div key={i} className={`circle-msg${m.role === "user" ? " mine" : ""}`}>
                {m.role !== "user" && (
                  <div className="circle-msg-av">
                    {m.av ? <img src={m.av} alt="" /> : <div style={{ width: "100%", height: "100%", background: m.role === "coach" ? "var(--gold)" : "var(--off2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: m.role === "coach" ? "white" : "var(--muted)" }}>{m.name[0]}</div>}
                  </div>
                )}
                <div className="circle-msg-body">
                  {m.role !== "user" && <div className="circle-msg-name">{m.name}</div>}
                  <div className="circle-msg-text">{m.text}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="circle-msg">
                <div className="circle-msg-av"><div style={{ width: "100%", height: "100%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "white" }}>C</div></div>
                <div className="circle-msg-body">
                  <div className="circle-msg-name">Coach AI</div>
                  <div className="circle-msg-text"><div className="typing-dots" style={{ background: "transparent", padding: 0 }}><span style={{ background: "var(--muted)", animationDelay: "0s" }}/><span style={{ background: "var(--muted)", animationDelay: ".2s" }}/><span style={{ background: "var(--muted)", animationDelay: ".4s" }}/></div></div>
                </div>
              </div>
            )}
            <div ref={endRef}/>
          </div>
          <div className="circle-input-row">
            <input className="circle-inp" value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Share your update with the circle..." />
            <button className="circle-send" onClick={send} disabled={loading || !inp.trim()}><Ico n="send" s={14} c="white"/></button>
          </div>
        </div>
        <div style={{ padding: "14px 24px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
          <button className="btn btn-dark btn-sm" onClick={() => { onClose(); }}>✓ Log today's check-in</button>
          <span style={{ fontSize: 12, color: "var(--muted)", alignSelf: "center" }}>Next group call: {circle.nextCheckin}</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────────── */
function Dashboard({ user, goal, onLogout, setToast }) {
  const [page, setPage] = useState("home");
  const [checkedIn, setCheckedIn] = useState(false);
  const [circleModal, setCircleModal] = useState(null);
  const [joinedCircles, setJoinedCircles] = useState([1, 3]);
  const [printModal, setPrintModal] = useState(false);
  const artStyle = ART_BG[goal?.aesthetic] || ART_BG["Bold & dark"];
  const streakDays = Array.from({ length: 28 }, (_, i) => ({ day: i + 1, done: i < 14, today: i === 14, future: i > 14 }));
  const progress = goal?.timeline ? (() => {
    const days = { "1 month": 30, "2 months": 60, "3 months": 90, "6 months": 180, "1 year": 365, "2+ years": 730 }[goal.timeline] || 90;
    return Math.min(Math.round((14 / days) * 100), 100);
  })() : 18;

  const coachSys = `You are a personal AI coach for ${user?.name} who is working on: "${goal?.goal}". Their why: "${goal?.why}". Timeline: ${goal?.timeline}. You know their full history. Be direct, warm, specific. 2-3 sentences max. Reference their actual goal. End with one question or action. No bullet points.`;

  const NavItem = ({ ico, label, id }) => (
    <button className={`dash-nav-item${page === id ? " active" : ""}`} onClick={() => setPage(id)}>
      <Ico n={ico} s={16}/>{label}
    </button>
  );

  const doCheckIn = () => { setCheckedIn(true); setToast("✓ Check-in logged! Streak: 15 days 🔥"); };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="dash-sidebar">
        <div style={{ fontFamily: "var(--serif)", fontSize: 20, marginBottom: 24, paddingLeft: 12, cursor: "pointer" }} onClick={() => setPage("home")}>manifest<span style={{ color: "var(--gold)" }}>.</span></div>
        <NavItem ico="home" label="Overview" id="home"/>
        <NavItem ico="goal" label="My Goal" id="goal"/>
        <NavItem ico="coach" label="AI Coach" id="coach"/>
        <NavItem ico="circle" label="Goal Circles" id="circles"/>
        <NavItem ico="art" label="Vision Art" id="art"/>
        <NavItem ico="streak" label="Streak" id="streak"/>
        <NavItem ico="print" label="Print Shop" id="print"/>
        <div style={{ flex: 1 }}/>
        <div style={{ padding: "12px", borderTop: "1px solid var(--border)", marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 600 }}>{user?.name?.[0]?.toUpperCase()}</div>
            <div><div style={{ fontSize: 13, fontWeight: 500 }}>{user?.name}</div><div style={{ fontSize: 11, color: "var(--muted)" }}>Pro plan</div></div>
          </div>
          <button className="dash-nav-item" onClick={onLogout} style={{ color: "var(--muted)", width: "100%" }}><Ico n="logout" s={14}/>Sign out</button>
        </div>
      </div>

      {/* Main */}
      <div className="dash-main">

        {/* OVERVIEW */}
        {page === "home" && (
          <div className="au">
            <div className="dash-section-title">Good morning, {user?.name?.split(" ")[0]}.</div>
            <div className="dash-section-sub">{checkedIn ? "You've checked in today. Keep the streak alive." : "You haven't checked in yet today."}</div>
            {!checkedIn && (
              <div style={{ background: "var(--ink)", borderRadius: "var(--radius-lg)", padding: "24px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 20, color: "white", marginBottom: 4 }}>Daily check-in</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>Did you work toward your goal today?</div>
                </div>
                <button className="btn btn-gold" onClick={doCheckIn}>Log today ✓</button>
              </div>
            )}
            <div className="stat-grid">
              <div className="stat-card"><div className="stat-val">15</div><div className="stat-lbl">Day streak 🔥</div></div>
              <div className="stat-card"><div className="stat-val">{progress}%</div><div className="stat-lbl">Goal progress</div><div className="progress-bar" style={{ marginTop: 8 }}><div className="progress-fill" style={{ width: `${progress}%` }}/></div></div>
              <div className="stat-card"><div className="stat-val">{joinedCircles.length}</div><div className="stat-lbl">Active circles</div></div>
              <div className="stat-card"><div className="stat-val">4.2k</div><div className="stat-lbl">Community rank</div></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="card">
                <div style={{ fontWeight: 500, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}><Ico n="goal" s={14} c="var(--gold)"/>Current goal</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 17, marginBottom: 8, lineHeight: 1.4 }}>{goal?.goal || "No goal set yet"}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className="badge badge-gold">{goal?.timeline}</span>
                  <span className="badge badge-gray">{goal?.category}</span>
                </div>
              </div>
              <div className="card" style={{ cursor: "pointer" }} onClick={() => setPage("coach")}>
                <div style={{ fontWeight: 500, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}><Ico n="coach" s={14} c="var(--gold)"/>Coach message</div>
                <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, fontStyle: "italic" }}>"{goal?.result?.coachMsg?.slice(0, 100)}..." <span style={{ color: "var(--gold)", fontStyle: "normal" }}>Continue →</span></div>
              </div>
            </div>
          </div>
        )}

        {/* MY GOAL */}
        {page === "goal" && (
          <div className="au">
            <div className="dash-section-title">My goal</div>
            <div className="dash-section-sub">Your complete goal profile and roadmap</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div className="card">
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>The goal</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 20, lineHeight: 1.4, marginBottom: 12 }}>{goal?.goal}</div>
                <div style={{ display: "flex", gap: 8 }}><span className="badge badge-gold">{goal?.timeline}</span><span className="badge badge-gray">{goal?.category}</span></div>
              </div>
              <div className="card">
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>The why</div>
                <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.72 }}>{goal?.why}</div>
              </div>
            </div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 500, marginBottom: 16 }}>90-day roadmap</div>
              {[["30 days", goal?.result?.m30], ["60 days", goal?.result?.m60], ["90 days", goal?.result?.m90]].map(([t, v], i) => (
                <div key={t} style={{ display: "flex", gap: 16, padding: "12px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none", alignItems: "flex-start" }}>
                  <div style={{ width: 60, fontSize: 12, fontWeight: 500, color: "var(--gold)", flexShrink: 0, paddingTop: 1 }}>{t}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.6 }}>{v}</div>
                  <span className={`badge ${i === 0 ? "badge-green" : "badge-gray"}`} style={{ flexShrink: 0, marginLeft: "auto" }}>{i === 0 ? "In progress" : "Upcoming"}</span>
                </div>
              ))}
            </div>
            <div className="card" style={{ background: "var(--ink)" }}>
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.3)", marginBottom: 10 }}>Your affirmation</div>
              <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 18, color: "rgba(255,255,255,.85)", lineHeight: 1.6 }}>"{goal?.result?.affirmation}"</div>
            </div>
          </div>
        )}

        {/* AI COACH */}
        {page === "coach" && (
          <div className="au">
            <div className="dash-section-title">AI Coach</div>
            <div className="dash-section-sub">Your personal coach knows your goal, history, and patterns</div>
            <ChatBox
              systemPrompt={coachSys}
              placeholder="Ask your coach anything..."
              dark={false}
              height={420}
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 16 }}>
              {["I'm feeling stuck today", "Help me plan this week", "I missed yesterday — what now?"].map(q => (
                <button key={q} className="btn btn-outline" style={{ justifyContent: "flex-start", textAlign: "left", padding: "10px 14px", fontSize: 12, height: "auto", whiteSpace: "normal", lineHeight: 1.5 }} onClick={() => {}}>{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* GOAL CIRCLES */}
        {page === "circles" && (
          <div className="au">
            <div className="dash-section-title">Goal Circles</div>
            <div className="dash-section-sub">Accountability groups matched by goal type. Real people, real progress.</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
              {CIRCLE_DATA.map(c => {
                const joined = joinedCircles.includes(c.id);
                return (
                  <div key={c.id} className="card" style={{ cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <span className="badge badge-gray" style={{ fontSize: 10 }}>{c.category}</span>
                      {joined && <span className="badge badge-green" style={{ fontSize: 10 }}>Joined</span>}
                    </div>
                    <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>Goal: {c.goal}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 14 }}>
                      <div style={{ display: "flex" }}>{c.avatars.map((av, i) => <div key={i} className="circle-av" style={{ marginLeft: i > 0 ? -8 : 0, zIndex: 3 - i }}><img src={av} alt=""/></div>)}</div>
                      <span style={{ fontSize: 12, color: "var(--muted)" }}>{c.members} members</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--muted)", marginBottom: 14 }}><Ico n="streak" s={11} c="var(--gold)"/>{c.streak}-day streak · Next: {c.nextCheckin}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {joined ? (
                        <button className="btn btn-dark btn-sm btn-full" onClick={() => setCircleModal(c)}>Open circle</button>
                      ) : (
                        <button className="btn btn-outline btn-sm btn-full" onClick={() => { setJoinedCircles(j => [...j, c.id]); setToast(`Joined "${c.name}"!`); }}>Join circle</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {circleModal && <CircleModal circle={circleModal} user={user} onClose={() => setCircleModal(null)}/>}
          </div>
        )}

        {/* VISION ART */}
        {page === "art" && (
          <div className="au">
            <div className="dash-section-title">Vision Art</div>
            <div className="dash-section-sub">Your personalized goal artwork — designed to be seen every day</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", background: artStyle.bg, aspectRatio: "4/5", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: .06, fontFamily: "var(--serif)", fontSize: 120, color: artStyle.fg }}>✦</div>
                <div style={{ position: "relative", zIndex: 1, padding: 32, textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 28, color: artStyle.fg, marginBottom: 12 }}>{goal?.result?.artTitle}</div>
                  <div style={{ fontSize: 13, color: artStyle.fg === "#111" ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.5)", lineHeight: 1.65 }}>{goal?.result?.artDesc}</div>
                </div>
              </div>
              <div>
                <div className="card" style={{ marginBottom: 12 }}>
                  <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 16, lineHeight: 1.6, color: "var(--ink)", marginBottom: 8 }}>"{goal?.result?.affirmation}"</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>Your daily affirmation</div>
                </div>
                <div className="card" style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 500, marginBottom: 8, fontSize: 14 }}>Style: {goal?.aesthetic}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>This artwork was generated to match your visual preference and goal. Every element reflects your specific journey.</div>
                </div>
                <button className="btn btn-gold btn-full btn-lg" onClick={() => setPage("print")}>Order a print →</button>
                <button className="btn btn-outline btn-full" style={{ marginTop: 8 }} onClick={() => setToast("New art concepts generating...")}>Generate new concepts</button>
              </div>
            </div>
          </div>
        )}

        {/* STREAK */}
        {page === "streak" && (
          <div className="au">
            <div className="dash-section-title">Streak tracker</div>
            <div className="dash-section-sub">15-day streak. Don't break the chain.</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
              <div className="stat-card" style={{ textAlign: "center" }}><div className="stat-val" style={{ color: "var(--gold)" }}>15</div><div className="stat-lbl">Current streak</div></div>
              <div className="stat-card" style={{ textAlign: "center" }}><div className="stat-val">21</div><div className="stat-lbl">Longest streak</div></div>
              <div className="stat-card" style={{ textAlign: "center" }}><div className="stat-val">89%</div><div className="stat-lbl">Completion rate</div></div>
            </div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 500, marginBottom: 16 }}>Last 28 days</div>
              <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                {["S","M","T","W","T","F","S"].map((d, i) => <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "var(--muted)", fontWeight: 500 }}>{d}</div>)}
              </div>
              <div className="streak-calendar">
                {streakDays.map(d => (
                  <div key={d.day} className={`streak-day ${d.future ? "future" : d.today ? "today" : d.done ? "done" : "missed"}`}>{d.day}</div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
                {[["var(--gold)", "Done"], ["var(--ink)", "Today"], ["var(--off2)", "Missed"], ["var(--off)", "Future"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted)" }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: c }}/>{l}
                  </div>
                ))}
              </div>
            </div>
            {!checkedIn && (
              <button className="btn btn-gold btn-lg" onClick={doCheckIn}>Log today's check-in ✓</button>
            )}
            {checkedIn && <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "var(--gold)", fontWeight: 500 }}><Ico n="check" s={16} c="var(--gold)"/>Checked in today! Great work.</div>}
          </div>
        )}

        {/* PRINT SHOP */}
        {page === "print" && (
          <div className="au">
            <div className="dash-section-title">Print shop</div>
            <div className="dash-section-sub">Museum-quality prints of your vision art, delivered to your door</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { size: '8×10"', price: "$29", type: "Poster", desc: "Matte fine art paper, vibrant colors" },
                { size: '12×16"', price: "$49", type: "Canvas", desc: "Gallery-wrapped canvas, ready to hang", featured: true },
                { size: '18×24"', price: "$79", type: "Framed", desc: "Black wood frame, museum glass" },
              ].map(p => (
                <div key={p.size} className="card" style={{ textAlign: "center", border: p.featured ? "2px solid var(--ink)" : "1px solid var(--border)", position: "relative" }}>
                  {p.featured && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: "var(--ink)", color: "white", fontSize: 10, fontWeight: 500, padding: "3px 12px", borderRadius: 20, whiteSpace: "nowrap" }}>Most popular</div>}
                  <div style={{ width: 60, height: 80, background: artStyle.bg, borderRadius: 8, margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 18, opacity: .7, color: artStyle.fg }}>✦</div>
                  <div style={{ fontWeight: 500, fontSize: 16 }}>{p.type}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", margin: "4px 0 8px" }}>{p.size}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14, lineHeight: 1.5 }}>{p.desc}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 28, marginBottom: 14 }}>{p.price}</div>
                  <button className="btn btn-dark btn-full btn-sm" onClick={() => setToast(`${p.type} added to cart! Checkout coming soon.`)}>Order now</button>
                </div>
              ))}
            </div>
            <div className="card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <Ico n="star" s={18} c="var(--gold)"/>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>All prints are produced on-demand and shipped within 3–5 business days. Free shipping on orders over $49. 100% satisfaction guarantee.</div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   LANDING PAGE
───────────────────────────────────────────── */
function Landing({ onSignup, onLogin, onStart }) {
  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="logo">manifest<span>.</span></div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })}>How it works</button>
          <button className="nav-link" onClick={() => document.getElementById("stories")?.scrollIntoView({ behavior: "smooth" })}>Stories</button>
          <button className="nav-link" onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>Pricing</button>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline btn-sm" onClick={onLogin}>Sign in</button>
          <button className="btn btn-dark btn-sm" onClick={onSignup}>Get started</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background: "var(--white)" }}>
        <div className="hero">
          <div className="hero-left">
            <div className="eyebrow au">Goal achievement, reimagined</div>
            <h1 className="display au1" style={{ marginBottom: 20 }}>Turn your goals<br/>into <em>lived</em> reality</h1>
            <p className="section-sub au2" style={{ marginBottom: 32 }}>Manifest pairs AI-generated vision art with daily coaching and real accountability — so your goals stop being wishes and start becoming your life.</p>
            <div style={{ display: "flex", gap: 10, marginBottom: 40 }} className="au3">
              <button className="btn btn-dark btn-lg" onClick={onStart}>Create your vision — free</button>
              <button className="btn btn-outline btn-lg" onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })}>See how it works</button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }} className="au3">
              <div className="avatars">
                {["photo-1507003211169-0a1dd7228f2d","photo-1494790108755-2616b612b786","photo-1438761681033-6461ffad8d80","photo-1472099645785-5658abf4ff4e"].map((id, i) => (
                  <div className="av-sm" key={i}><img src={`https://images.unsplash.com/${id}?w=60&h=60&fit=crop&crop=face`} alt=""/></div>
                ))}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}><strong style={{ color: "var(--ink)" }}>12,400+</strong> people building their dream life</div>
            </div>
          </div>
          <div className="hero-right">
            <div className="photo-stack">
              {[
                { src:"photo-1571019613454-1cb2f99b2d8b", w:250, h:320, top:10, left:10, rot:-3, name:"James T.", goal:"Completed first marathon", badge:"3:52 finish", delay:"0s" },
                { src:"photo-1573496359142-b8d87734a5a2", w:230, h:290, top:30, right:0, rot:2.5, name:"Ariana M.", goal:"Launched her brand", badge:"$10k first month", delay:"0.4s" },
                { src:"photo-1500648767791-00dcc994a43e", w:210, h:260, bottom:10, left:60, rot:1, name:"Marcus L.", goal:"Saved first $50k", badge:"4 months early", delay:"0.8s" },
              ].map((p, i) => (
                <div key={i} className="pcard" style={{ width: p.w, height: p.h, top: p.top, bottom: p.bottom, left: p.left, right: p.right, transform: `rotate(${p.rot}deg)`, animation: `float 6s ${p.delay} ease-in-out infinite`, "--r": `${p.rot}deg` }}>
                  <img src={`https://images.unsplash.com/${p.src}?w=400&h=500&fit=crop&crop=top`} alt=""/>
                  <div className="pcard-label">
                    <div className="pcard-name">{p.name}</div>
                    <div className="pcard-goal">{p.goal}</div>
                    <div className="pcard-badge">{p.badge}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {["Vision art","Daily coaching","Real accountability","Goal circles","Print on demand","AI-powered","Streak tracking","Vision art","Daily coaching","Real accountability","Goal circles","Print on demand","AI-powered","Streak tracking"].map((t, i) => (
            <React.Fragment key={i}><span className="t-item">{t}</span><span className="t-dot" style={{ padding: "0 4px", color: "var(--gold)" }}>·</span></React.Fragment>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="section section-off" id="how">
        <div className="container">
          <div style={{ maxWidth: 520, marginBottom: 0 }}>
            <div className="eyebrow">How it works</div>
            <h2 className="display" style={{ marginBottom: 12 }}>A system built around<br/>how humans actually change</h2>
            <p className="section-sub">Most goal apps track tasks. Manifest tracks transformation.</p>
          </div>
          <div className="how-grid">
            {[
              { n:"01", title:"Tell us your goal", desc:"A 5-minute intake that goes beyond 'what' to understand your why, your fears, your timeline, and what success really means to you." },
              { n:"02", title:"Get your vision art", desc:"AI generates 5 personalized visual concepts — beautiful enough to frame, specific enough to feel like yours. Not generic. Yours." },
              { n:"03", title:"Meet your AI coach", desc:"Your coach knows your full story. It checks in daily, asks the hard questions, and adapts based on your actual patterns and progress." },
              { n:"04", title:"Build real momentum", desc:"Daily streaks, milestone unlocks, weekly reviews, and a community of people on the same journey. Momentum becomes identity." },
            ].map(h => (
              <div className="how-cell" key={h.n}>
                <div className="how-num">{h.n}</div>
                <div className="how-title">{h.title}</div>
                <div className="how-desc">{h.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STORIES */}
      <div className="section" id="stories">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 0 }}>
            <div><div className="eyebrow">Real people. Real results.</div><h2 className="display">Goals that became real</h2></div>
            <div style={{ display: "flex", gap: 32 }}>
              {[["12k+","Goals created"],["94%","Stay on track"],["4.9","Avg rating"]].map(([v, l]) => (
                <div key={l} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: 16 }}>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 32 }}>{v}</div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="story-grid">
            {[
              { img:"photo-1571019613454-1cb2f99b2d8b", av:"photo-1507003211169-0a1dd7228f2d", name:"James T.", goal:"Completed first marathon", quote:"The vision art is on my wall. Every morning I see who I'm becoming. I crossed the line in 3:52." },
              { img:"photo-1573496359142-b8d87734a5a2", av:"photo-1494790108755-2616b612b786", name:"Ariana M.", goal:"Launched skincare brand", quote:"The coach called me out when I was making excuses. I launched 3 weeks ahead of schedule." },
              { img:"photo-1554224155-6726b3ff858f", av:"photo-1500648767791-00dcc994a43e", name:"Marcus L.", goal:"Saved first $50,000", quote:"The weekly reports showed me I was self-sabotaging at every milestone. Hit $50k four months early." },
            ].map(s => (
              <div className="story-card" key={s.name}>
                <div className="story-img"><img src={`https://images.unsplash.com/${s.img}?w=600&h=380&fit=crop&crop=top`} alt=""/></div>
                <div className="story-body">
                  <div className="story-quote">"{s.quote}"</div>
                  <div className="story-author">
                    <div className="story-av"><img src={`https://images.unsplash.com/${s.av}?w=70&h=70&fit=crop&crop=face`} alt=""/></div>
                    <div><div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div><div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 500 }}>{s.goal}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI COACH DEMO */}
      <div style={{ background: "var(--ink)", padding: "96px 48px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
            <div>
              <div className="eyebrow" style={{ color: "rgba(255,255,255,.4)" }}>Live demo — try it now</div>
              <h2 className="display" style={{ color: "white", marginBottom: 16 }}>Your coach knows<br/><em>your whole story</em></h2>
              <p className="section-sub" style={{ color: "rgba(255,255,255,.45)", marginBottom: 24 }}>Not a chatbot. An accountability partner that knows your goal, your history, and what's actually holding you back.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Available 24/7, never judges","Knows your exact goal and why","Adapts based on your progress","Weekly insights and reviews"].map(f => (
                  <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "rgba(255,255,255,.6)" }}>
                    <div style={{ width: 18, height: 18, border: "1px solid var(--gold)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ico n="check" s={10} c="var(--gold)"/></div>{f}
                  </div>
                ))}
              </div>
            </div>
            <div className="chat-hdr" style={{ flexDirection: "column", padding: 0, border: "none" }}>
              <div className="chat-wrap" style={{ width: "100%" }}>
                <div className="chat-hdr">
                  <div className="chat-av-coach">M</div>
                  <div><div style={{ color: "white", fontSize: 13, fontWeight: 500 }}>Manifest Coach</div><div style={{ fontSize: 11, color: "#4caf50" }}>● Active now</div></div>
                </div>
                <ChatBox
                  systemPrompt="You are a direct, warm, insightful life coach inside Manifest. Keep replies to 2-3 sentences max. Be specific and human. Reference exactly what the user says. End with one question or action. No bullet points."
                  placeholder="Tell me about your goal..."
                  dark={true}
                  height={260}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GOAL CIRCLES PREVIEW */}
      <div className="section section-off">
        <div className="container">
          <div style={{ maxWidth: 520, marginBottom: 0 }}>
            <div className="eyebrow">Goal Circles</div>
            <h2 className="display" style={{ marginBottom: 12 }}>Accountability that<br/><em>actually sticks</em></h2>
            <p className="section-sub">Matched with 3–5 people working toward the same goal. Weekly group check-ins. Shared streaks. Real accountability.</p>
          </div>
          <div className="circles-grid">
            {CIRCLE_DATA.slice(0, 3).map(c => (
              <div key={c.id} className="circle-card">
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span className="badge badge-gray" style={{ fontSize: 10 }}>{c.category}</span>
                  <span style={{ fontSize: 11, color: "var(--gold)", fontWeight: 500 }}><Ico n="streak" s={10} c="var(--gold)"/> {c.streak} days</span>
                </div>
                <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>Goal: {c.goal}</div>
                <div style={{ display: "flex" }}>{c.avatars.map((av, i) => <div key={i} className="circle-av" style={{ marginLeft: i > 0 ? -8 : 0 }}><img src={av} alt=""/></div>)}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button className="btn btn-dark btn-lg" onClick={onStart}>Join a circle free →</button>
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div className="section" id="pricing">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 480, margin: "0 auto 0" }}>
            <div className="eyebrow">Pricing</div>
            <h2 className="display" style={{ marginBottom: 12 }}>Start free, upgrade<br/>when you're ready</h2>
          </div>
          <div className="pricing-grid">
            {[
              { name:"Free", price:"$0", period:"forever", desc:"Everything you need to start.", feats:["1 goal + vision art","3 AI art concepts","30-day AI coaching","Daily reminders"], cta:"Get started free", featured:false },
              { name:"Pro", price:"$9", period:"/month", desc:"For serious goal setters.", feats:["Unlimited goals","5 AI concepts/goal","Full AI coach","Streak + analytics","Goal Circles","Weekly reports"], cta:"Start free trial", featured:true },
              { name:"Elite", price:"$29", period:"/month", desc:"For those who don't leave goals to chance.", feats:["Everything in Pro","Human coach session/mo","Free monthly print","Premium art styles","Priority support"], cta:"Get Elite", featured:false },
            ].map(p => (
              <div key={p.name} className={`p-card${p.featured ? " featured" : ""}`}>
                {p.featured && <div className="p-badge">Most popular</div>}
                <div className="p-name">{p.name}</div>
                <div className="p-price">{p.price}</div>
                <div className="p-period">{p.period}</div>
                <div className="p-desc">{p.desc}</div>
                <div className="p-divider"/>
                <div className="p-feats">{p.feats.map(f => <div className="p-feat" key={f}><span className="p-check">✓</span>{f}</div>)}</div>
                <button className={`btn ${p.featured ? "btn-dark" : "btn-outline"} btn-full`} onClick={onStart}>{p.cta}</button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 20 }}>No credit card required · Cancel anytime · 30-day money-back guarantee</p>
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div style={{ background: "var(--ink)", padding: "96px 48px", textAlign: "center" }}>
        <h2 className="display" style={{ color: "white", marginBottom: 16 }}>Your future self is<br/><em>already waiting.</em></h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,.4)", marginBottom: 32 }}>Start free. No credit card. 5 minutes.</p>
        <button className="btn btn-gold btn-lg" onClick={onStart}>Create my vision now →</button>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">manifest<span>.</span></div>
            <div className="footer-tagline">The world's most purposeful goal system. Not a vision board — a transformation engine.</div>
            <button className="btn btn-gold btn-sm" onClick={onStart}>Start free →</button>
          </div>
          {[
            { title:"Product", links:["How it works","AI Coach","Vision Art","Pricing","Goal Circles","Print Shop"] },
            { title:"Company", links:["About","Blog","Careers","Press","Contact"] },
            { title:"Legal",   links:["Privacy Policy","Terms of Service","Cookie Policy","Support"] },
          ].map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              {col.links.map(l => <div key={l} className="footer-link">{l}</div>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Manifest. All rights reserved.</span>
          <span>Built with purpose · Powered by AI</span>
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  const [view, setView]   = useState("landing");   // landing | dashboard
  const [user, setUser]   = useState(null);
  const [goal, setGoal]   = useState(null);
  const [modal, setModal] = useState(null);         // null | "auth-login" | "auth-signup" | "onboarding"
  const [toast, setToastMsg] = useState("");

  const setToast = useCallback(msg => { setToastMsg(msg); setTimeout(() => setToastMsg(""), 3500); }, []);

  const handleAuth = (userData) => {
    setUser(userData);
    setModal(null);
    if (!goal) setModal("onboarding");
    else setView("dashboard");
  };

  const handleComplete = (goalData) => {
    setGoal(goalData);
    setModal(null);
    setView("dashboard");
    setToast("Your manifest is live! Welcome to Manifest. ✦");
  };

  const handleLogout = () => { setUser(null); setGoal(null); setView("landing"); setModal(null); };

  return (
    <>
      <G/>
      {view === "landing" && (
        <Landing
          onSignup={() => setModal("auth-signup")}
          onLogin={() => setModal("auth-login")}
          onStart={() => { if (user) setModal("onboarding"); else setModal("auth-signup"); }}
        />
      )}
      {view === "dashboard" && user && (
        <Dashboard user={user} goal={goal} onLogout={handleLogout} setToast={setToast}/>
      )}
      {modal === "auth-login" && <AuthModal defaultTab="login" onClose={() => setModal(null)} onAuth={handleAuth}/>}
      {modal === "auth-signup" && <AuthModal defaultTab="signup" onClose={() => setModal(null)} onAuth={handleAuth}/>}
      {modal === "onboarding" && (
        <Onboarding
          onClose={() => setModal(null)}
          onComplete={handleComplete}
          initialName={user?.name || ""}
          initialEmail={user?.email || ""}
        />
      )}
      {toast && <Toast msg={toast} onDone={() => setToastMsg("")}/>}
    </>
  );
}