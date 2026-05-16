import { useState, useEffect, useRef } from "react";

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }
    body {
      font-family: 'DM Sans', sans-serif;
      color: #3d2810;
      /* Dark verdigris-copper surround — like the template's distressed border */
      background:
        radial-gradient(ellipse at 4% 4%,   rgba(60,110,90,0.65) 0%, transparent 28%),
        radial-gradient(ellipse at 96% 4%,  rgba(80,60,20,0.55)  0%, transparent 24%),
        radial-gradient(ellipse at 4% 96%,  rgba(50,80,60,0.50)  0%, transparent 26%),
        radial-gradient(ellipse at 96% 96%, rgba(90,60,20,0.55)  0%, transparent 26%),
        radial-gradient(ellipse at 50% 50%, rgba(40,70,55,0.30)  0%, transparent 60%),
        linear-gradient(135deg, #110e08 0%, #0b1510 45%, #110e08 100%);
      background-attachment: fixed;
    }
    #root { height: 100%; display: flex; justify-content: center; align-items: flex-start; }

    /* App container — parchment panel with burned-edge shadow */
    .app-shell {
      width: 100%;
      max-width: 430px;
      min-height: 100vh;
      position: relative;
      background:
        radial-gradient(ellipse at 15% 10%, rgba(130,155,70,0.18) 0%, transparent 40%),
        radial-gradient(ellipse at 82% 8%,  rgba(200,185,130,0.20) 0%, transparent 36%),
        radial-gradient(ellipse at 68% 88%, rgba(110,140,60,0.14)  0%, transparent 42%),
        linear-gradient(160deg, #f5e8d4 0%, #edd9a8 42%, #c4a060 72%, #7a5028 100%);
      box-shadow:
        inset 0 0 40px rgba(60,30,5,0.22),
        0 0 0 1px rgba(80,55,20,0.5),
        0 0 30px rgba(5,10,5,0.9),
        0 0 80px rgba(0,0,0,0.8);
    }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: rgba(220,200,160,0.3); }
    ::-webkit-scrollbar-thumb { background: #c9a96e88; border-radius: 2px; }

    @keyframes fadeUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
    @keyframes pulseGlow { 0%,100%{box-shadow:0 0 12px #c9a96e55} 50%{box-shadow:0 0 28px #c9a96e99} }
    @keyframes spin      { to{transform:rotate(360deg)} }
    @keyframes floatDot  { 0%,100%{transform:translateY(0);opacity:.4} 50%{transform:translateY(-7px);opacity:1} }
    @keyframes scanLine  { 0%{top:0} 100%{top:100%} }
    @keyframes gradShift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
    @keyframes slideUp   { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }
    @keyframes pop       { 0%{transform:scale(.8);opacity:0} 70%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }

    .fade-up  { animation: fadeUp .35s ease forwards; }
    .fade-in  { animation: fadeIn .3s ease forwards; }
    .slide-up { animation: slideUp .4s cubic-bezier(.16,1,.3,1) forwards; }
    .pop      { animation: pop .35s cubic-bezier(.16,1,.3,1) forwards; }
    .pulse-glow { animation: pulseGlow 2.5s ease-in-out infinite; }

    /* Script heading style — like the template's cursive headers */
    .script { font-family:'Playfair Display',serif; font-style:italic; }

    .btn-primary {
      background: linear-gradient(135deg,#c9a96e,#e8c87a,#c9a96e);
      background-size:200% 200%; animation:gradShift 3s ease infinite;
      border:none; border-radius:14px; color:#2a1a06;
      font-family:'DM Sans',sans-serif; font-weight:600; font-size:15px;
      padding:14px 28px; cursor:pointer; width:100%;
      transition:transform .2s,box-shadow .2s;
    }
    .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 28px #c9a96e55;}
    .btn-primary:active{transform:translateY(0);}
    .btn-primary:disabled{opacity:.5;cursor:not-allowed;animation:none;background:#c9a96e;}

    .btn-ghost {
      background: rgba(255,248,230,0.55);
      border: 1px solid rgba(120,90,40,0.28);
      border-radius:14px; color:#7a5830;
      font-family:'DM Sans',sans-serif; font-size:14px;
      padding:12px 22px; cursor:pointer; width:100%; transition:all .2s;
    }
    .btn-ghost:hover{border-color:#c9a96e88;color:#3d2810;background:rgba(255,248,230,0.85);}

    .card {
      background: rgba(255,250,236,0.86);
      border: 1px solid rgba(120,90,40,0.16);
      border-radius:18px; overflow:hidden;
      backdrop-filter: blur(10px);
      /* subtle inner burn */
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 12px rgba(80,50,10,0.10);
      transition:transform .25s,box-shadow .25s;
    }
    .card:hover{transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.5),0 10px 32px rgba(80,50,10,0.18);}
    .card-pressable{cursor:pointer;}

    input,textarea {
      background: rgba(255,250,234,0.88);
      border: 1px solid rgba(120,90,40,0.22);
      border-radius:12px; color:#3d2810;
      font-family:'DM Sans',sans-serif; font-size:14px;
      padding:13px 16px; width:100%; transition:border-color .2s; outline:none;
      box-shadow: inset 0 1px 3px rgba(80,50,10,0.08);
    }
    input:focus,textarea:focus{border-color:#c9a96e99;}
    input::placeholder,textarea::placeholder{color:#b8a070;}

    .tab-btn {
      background:none; border:none; cursor:pointer;
      display:flex; flex-direction:column; align-items:center;
      gap:4px; padding:8px 14px; border-radius:12px;
      transition:all .25s; color:#9a7840;
    }
    .tab-btn.active{color:#c9a96e;}
    .tab-btn:hover:not(.active){color:#7a5830;}

    .msg-bubble { max-width:72%; padding:11px 15px; border-radius:18px; font-size:14px; line-height:1.55; animation:fadeUp .25s ease forwards; }
    .msg-bubble.sent { background:linear-gradient(135deg,#c9a96e33,#c9a96e55); border:1px solid #c9a96e66; border-bottom-right-radius:4px; align-self:flex-end; color:#3d2810; }
    .msg-bubble.recv { background:rgba(255,248,224,0.94); border:1px solid rgba(120,90,40,0.20); border-bottom-left-radius:4px; align-self:flex-start; color:#3d2810; }

    .scanner-overlay { position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit; }
    .scanner-overlay::after { content:''; position:absolute; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,#c9a96e,transparent); animation:scanLine 2.5s linear infinite; }

    .badge-chip { display:inline-flex; align-items:center; gap:5px; background:rgba(255,242,200,0.82); border:1px solid rgba(120,90,40,0.24); border-radius:99px; padding:4px 10px; font-size:11px; color:#7a5020; font-weight:500; }
    .nav-indicator { width:4px;height:4px;background:#c9a96e;border-radius:50%;margin:0 auto; }

    .story-card { flex-shrink:0; width:170px; border-radius:16px; overflow:hidden; cursor:pointer; transition:transform .2s; }
    .story-card:hover{transform:scale(1.03);}

    .search-result-item { display:flex; align-items:center; gap:12px; padding:13px 16px; border-radius:14px; cursor:pointer; border:1px solid rgba(120,90,40,0.16); background:rgba(255,250,236,0.86); backdrop-filter:blur(6px); transition:all .2s; }
    .search-result-item:hover{border-color:#c9a96e66;background:rgba(255,250,236,0.97);}

    .modal-overlay { position:fixed;inset:0;background:rgba(40,22,4,.65);backdrop-filter:blur(8px); display:flex;align-items:flex-end;justify-content:center; z-index:1000; animation:fadeIn .2s ease; }
    .modal-sheet { background:rgba(255,250,230,0.98); border:1px solid rgba(120,90,40,0.22); border-radius:24px 24px 0 0; padding:24px 24px 44px; width:100%; max-width:430px; animation:slideUp .35s cubic-bezier(.16,1,.3,1); box-shadow: 0 -8px 40px rgba(80,50,10,0.18); }

    /* Diagonal accent stripe — nod to the template's teal diagonal bar */
    .section-accent {
      position: relative;
      overflow: hidden;
    }
    .section-accent::before {
      content:'';
      position:absolute;
      top:0; left:-10px; right:-10px; height:3px;
      background: linear-gradient(90deg, transparent, #5a9a88, #7abd9e, #5a9a88, transparent);
      opacity: 0.7;
    }
  `}</style>
);

const Icon = ({ name, size = 22, color = "currentColor" }: { name: string; size?: number; color?: string }) => {
  const p = { fill: "none", stroke: color, strokeWidth: "1.8", viewBox: "0 0 24 24", width: size, height: size };
  const icons: Record<string, JSX.Element> = {
    home:    <svg {...p}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    search:  <svg {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    upload:  <svg {...p}><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>,
    chat:    <svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    user:    <svg {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    bell:    <svg {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    arrow:   <svg {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    back:    <svg {...p}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
    pin:     <svg {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    send:    <svg {...p}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    check:   <svg {...p}><polyline points="20 6 9 17 4 12"/></svg>,
    shield:  <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    img:     <svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    camera:  <svg {...p}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
    heart:   <svg {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    ai:      <svg {...p}><path d="M12 2a10 10 0 1 0 10 10"/><path d="m16 2 4 4-4 4"/><path d="M20 6H12"/></svg>,
    x:       <svg {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    eye:     <svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    filter:  <svg {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    lock:    <svg {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    plus:    <svg {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    bookmark:<svg {...p}><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
    info:    <svg {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    trash:   <svg {...p}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
    settings:<svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  };
  return icons[name] || <svg width={size} height={size} />;
};

// ─── THEME ────────────────────────────────────────────────────────────────────
const C = {
  card:      "rgba(255,250,236,0.86)",
  cardAlt:   "rgba(255,246,220,0.72)",
  cardInner: "rgba(255,242,210,0.92)",
  border:    "rgba(120,90,40,0.16)",
  borderMid: "rgba(120,90,40,0.24)",
  borderHi:  "rgba(120,90,40,0.38)",
  text:      "#3d2810",
  textSec:   "#7a5830",
  textMut:   "#9a7840",
  textDim:   "#b8a070",
  gold:      "#c9a96e",
  goldBg:    "rgba(201,169,110,0.14)",
  goldBdr:   "rgba(201,169,110,0.32)",
  // Verdigris teal — from the template's copper patina accent
  teal:      "#5a9a88",
  tealDark:  "#3d7060",
  tealBg:    "rgba(90,154,136,0.12)",
  tealBdr:   "rgba(90,154,136,0.34)",
  // Army green (mist color)
  army:      "#7a9640",
  armyBg:    "rgba(122,150,64,0.13)",
  armyBdr:   "rgba(122,150,64,0.36)",
  // Warm red
  red:       "#b84830",
  redBg:     "rgba(184,72,48,0.10)",
  redBdr:    "rgba(184,72,48,0.30)",
  brand:     "#7a4820",
  nav:       "rgba(255,248,224,0.97)",
};

const trustTier = (s: number) =>
  s >= 80 ? { label: "Trusted",    color: C.teal    } :
  s >= 50 ? { label: "Standard",   color: C.gold    } :
  s >= 20 ? { label: "Risky",      color: "#c4782a" } :
            { label: "Restricted", color: C.red     };

const confColor = (v: number) => v >= 80 ? C.teal : v >= 60 ? C.gold : "#c4782a";

const ITEM_COLORS: Record<string, string> = {
  portrait: "#c9925a", military: "#7a9640", album: "#9a7840",
  jewelry: "#c4a060", documents: "#7a8a60", heirloom: "#b8906a",
};
const ITEM_EMOJIS: Record<string, string> = { portrait: "🖼️", military: "🏅", album: "📷", jewelry: "💍", documents: "📜", heirloom: "⚱️" };

const ITEMS = [
  { id: 1, title: "Family Portrait — 1987", desc: "Found in a storage unit in Phoenix, AZ. Shows a family of four at a lake cabin.", type: "Photo", category: "portrait", location: "Phoenix, AZ", distance: "2.3 mi", confidence: 94, uploader: "Anonymous_Finder_7", trust: 87, time: "3h ago", tags: ["family", "portrait", "1980s"], urgent: true, face: 91, object: 87, text: 72, geo: 88 },
  { id: 2, title: "Military Medals & Dog Tags", desc: "Vietnam-era medals and two dog tags. Name partially legible — 'R. Caldwell'. Found in storage auction in Tucson.", type: "Military", category: "military", location: "Tucson, AZ", distance: "12 mi", confidence: 78, uploader: "StorageHero_22", trust: 72, time: "7h ago", tags: ["military", "Vietnam", "medals"], urgent: false, face: 0, object: 82, text: 88, geo: 71 },
  { id: 3, title: "Baby Album — 1970s", desc: "Complete photo album. Handwritten labels say 'Emma, first year'. Found in New Mexico.", type: "Album", category: "album", location: "Albuquerque, NM", distance: "28 mi", confidence: 61, uploader: "Recoverer_Ana", trust: 91, time: "1d ago", tags: ["baby", "album", "1970s", "Emma"], urgent: false, face: 58, object: 64, text: 71, geo: 55 },
  { id: 4, title: "Wedding Ring + Engraved Locket", desc: "A rose gold wedding band and a heart-shaped locket engraved 'M.J. 1962'. Found in estate storage.", type: "Jewelry", category: "jewelry", location: "Las Vegas, NV", distance: "4.1 mi", confidence: 88, uploader: "Anonymous_Finder_7", trust: 87, time: "5h ago", tags: ["wedding", "jewelry", "locket", "1962"], urgent: true, face: 0, object: 91, text: 85, geo: 82 },
  { id: 5, title: "Leather-bound Documents 1940s", desc: "Legal-looking documents, possibly immigration papers. Names include 'Kowalski family, Warsaw'.", type: "Document", category: "documents", location: "Chicago, IL", distance: "38 mi", confidence: 67, uploader: "Heritage_Hunter", trust: 63, time: "2d ago", tags: ["documents", "1940s", "immigration"], urgent: false, face: 0, object: 71, text: 94, geo: 48 },
  { id: 6, title: "Ceramic Urn — Inscribed", desc: "Decorative urn with inscription 'Beloved Father, 1924–2001, John R. Hartley'. Found in abandoned storage.", type: "Heirloom", category: "heirloom", location: "Denver, CO", distance: "8 mi", confidence: 82, uploader: "StorageHero_22", trust: 72, time: "12h ago", tags: ["urn", "heirloom", "Hartley", "memorial"], urgent: true, face: 0, object: 78, text: 96, geo: 74 },
];

const MESSAGES_INIT = [
  { id: 1, text: "Hi — I think this might be from my grandmother's storage unit. Can you tell me more?", sent: false, time: "10:32 AM" },
  { id: 2, text: "Of course! It came from a unit in Phoenix, near the 51 freeway. Auctioned last month.", sent: true, time: "10:34 AM" },
  { id: 3, text: "That matches. She moved in 2021. Is there writing on the back of any photos?", sent: false, time: "10:35 AM" },
  { id: 4, text: "Yes — one says 'Summer at the Cabin, 1987, love Mom'. There's also a small red album.", sent: true, time: "10:37 AM" },
];

const NOTIFS = [
  { id: 1, icon: "🔍", title: "New 94% match found", desc: "Someone uploaded a photo that closely matches your search.", time: "3h ago", read: false },
  { id: 2, icon: "💬", title: "Message from Anonymous_Finder_7", desc: "They've responded to your ownership inquiry.", time: "5h ago", read: false },
  { id: 3, icon: "✅", title: "Verification approved", desc: "Your submitted documents were confirmed.", time: "1d ago", read: true },
  { id: 4, icon: "🏅", title: "Badge earned: Community Hero", desc: "You've helped 5 people locate their lost items!", time: "2d ago", read: true },
  { id: 5, icon: "📍", title: "3 new uploads near Phoenix, AZ", desc: "New items matching your saved search.", time: "3d ago", read: true },
  { id: 6, icon: "⚡", title: "Urgent: Item may be resold soon", desc: "A matched item marked urgent. Act within 48h.", time: "6h ago", read: false },
];

const CHAT_ROOMS = [
  { id: 1, name: "Anonymous_Finder_7", item: "Family Portrait — 1987", match: 94, online: true, unread: 2, lastMsg: "Yes — one says 'Summer at the Cabin'...", time: "Now" },
  { id: 2, name: "StorageHero_22", item: "Military Medals & Dog Tags", match: 78, online: false, unread: 0, lastMsg: "I can send more photos tomorrow.", time: "2h" },
  { id: 3, name: "Heritage_Hunter", item: "Leather-bound Documents", match: 67, online: true, unread: 1, lastMsg: "The stamps look like late 1940s.", time: "Yesterday" },
];

const STORIES = [
  { id: 1, emoji: "👨‍👩‍👧", title: "Martinez Family", sub: "Album returned after 4 years", color: "#c9925a" },
  { id: 2, emoji: "🏅", title: "R. Caldwell's Medals", sub: "Vietnam vet's honors found", color: "#7a9640" },
  { id: 3, emoji: "💍", title: "Emma's Wedding Ring", sub: "Lost in move, back in 3 days", color: "#c4a060" },
  { id: 4, emoji: "⚱️", title: "Hartley Memorial", sub: "Family found father's urn", color: "#5a9a88" },
];

type Item = typeof ITEMS[0];
type ChatRoom = typeof CHAT_ROOMS[0];

const ItemVisual = ({ category, size = "full", scanning = false }: { category: string; size?: string; scanning?: boolean }) => {
  const col = ITEM_COLORS[category] || "#c9925a";
  const h = size === "full" ? 200 : size === "sm" ? 54 : 110;
  return (
    <div style={{ height: h, background: `linear-gradient(135deg,${col}44,${col}77)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 40%,${col}55,transparent 65%)` }} />
      <span style={{ fontSize: size === "full" ? 56 : size === "sm" ? 22 : 38, position: "relative", zIndex: 1 }}>{ITEM_EMOJIS[category] || "📦"}</span>
      {(scanning || size === "full") && <div className="scanner-overlay" />}
    </div>
  );
};

const ConfBar = ({ value, label }: { value: number; label?: string }) => {
  const col = confColor(value);
  return (
    <div>
      {label && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12, color: C.textMut }}><span>{label}</span><span style={{ color: col, fontWeight: 600 }}>{value}%</span></div>}
      <div style={{ height: 5, background: C.border, borderRadius: 99 }}><div style={{ height: "100%", width: `${value}%`, borderRadius: 99, background: `linear-gradient(90deg,${col}88,${col})`, transition: "width .8s ease" }} /></div>
    </div>
  );
};

const TrustRing = ({ score, size = 40 }: { score: number; size?: number }) => {
  const { color } = trustTier(score);
  const r = size / 2 - 3, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.border} strokeWidth="3" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="3" strokeDasharray={`${(score / 100) * circ} ${circ}`} strokeLinecap="round" />
    </svg>
  );
};

// ─── PAGE HEADER — matches template's script title style ──────────────────────
const PageHeader = ({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) => (
  <div className="section-accent" style={{ padding: "18px 20px 14px", marginBottom: 4 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        {subtitle && <p style={{ fontSize: 12, color: C.textMut, marginBottom: 3 }}>{subtitle}</p>}
        <h2 className="script" style={{ fontSize: 28, color: C.text, lineHeight: 1.1 }}>{title}</h2>
      </div>
      {right && <div style={{ marginTop: 4 }}>{right}</div>}
    </div>
  </div>
);

// ─── SPLASH ───────────────────────────────────────────────────────────────────
const SplashScreen = ({ onDone }: { onDone: () => void }) => {
  const [ph, setPh] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPh(1), 500), t2 = setTimeout(() => setPh(2), 1300), t3 = setTimeout(onDone, 2900);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(ellipse at 8% 8%, rgba(60,110,90,0.60) 0%, transparent 30%), radial-gradient(ellipse at 92% 92%, rgba(60,90,70,0.50) 0%, transparent 28%), linear-gradient(160deg, #f5e8d4 0%, #edd9a8 42%, #c4a060 72%, #7a5028 100%)" }}>
      {/* Verdigris corner accents like the template */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "linear-gradient(90deg, rgba(60,110,90,0.8), rgba(90,154,136,0.6), rgba(60,110,90,0.8))" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 6, background: "linear-gradient(90deg, rgba(60,110,90,0.8), rgba(90,154,136,0.6), rgba(60,110,90,0.8))" }} />
      <div style={{ opacity: ph >= 1 ? 1 : 0, transition: "opacity .7s", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, margin: "0 auto 22px", background: "rgba(255,250,236,0.92)", border: `1px solid ${C.goldBdr}`, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)", boxShadow: "0 4px 20px rgba(80,50,10,0.18)" }} className="pulse-glow">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="16" r="8" stroke={C.gold} strokeWidth="2" />
            <path d="M9 36c0-6.075 4.925-11 11-11s11 4.925 11 11" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
            <circle cx="29" cy="8" r="3" fill={C.teal} opacity=".8" />
            <line x1="26.5" y1="10" x2="23" y2="13.5" stroke={C.teal} strokeWidth="1.5" opacity=".5" />
          </svg>
        </div>
        <h1 className="script" style={{ fontSize: 40, color: C.text, letterSpacing: "-0.5px" }}>
          Storage<span style={{ color: C.tealDark }}>Connection</span>
        </h1>
        <div style={{ height: 2, width: 120, margin: "12px auto", background: `linear-gradient(90deg,transparent,${C.teal},transparent)` }} />
        <p style={{ marginTop: 6, color: C.textMut, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" }}>Reuniting What Was Lost</p>
      </div>
      <div style={{ position: "absolute", bottom: 60, opacity: ph >= 2 ? 1 : 0, transition: "opacity .5s", textAlign: "center" }}>
        <div style={{ display: "flex", gap: 7, justifyContent: "center" }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.gold, animation: `floatDot 1.4s ease ${i * .25}s infinite` }} />)}
        </div>
        <p style={{ marginTop: 14, color: C.textMut, fontSize: 12 }}>Powered by AI recognition</p>
      </div>
    </div>
  );
};

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
const Onboarding = ({ onDone }: { onDone: () => void }) => {
  const [step, setStep] = useState(0);
  const slides = [
    { emoji: "🔍", title: "AI Finds Your Lost Items", body: "Upload a photo. Our AI scans faces, objects, and text — then matches it to items found in storage units, auctions, and estates nationwide." },
    { emoji: "📍", title: "Geo-Intelligent Matching", body: "Results ranked by 70% AI confidence + 30% geographic proximity. Closer matches rise higher in your feed." },
    { emoji: "🤝", title: "Anonymous & Safe", body: "Communicate through encrypted chat rooms. Your real identity is never exposed — only your alias." },
    { emoji: "💛", title: "Join the Community", body: "Thousands of finders share items every day. Every upload might be the one that changes someone's life." },
  ];
  const s = slides[step];
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", padding: "32px 28px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 28 }}>
        <div style={{ display: "flex", gap: 7 }}>{slides.map((_, i) => <div key={i} style={{ height: 3, width: i === step ? 28 : 8, borderRadius: 99, background: i <= step ? C.teal : C.border, transition: "all .3s" }} />)}</div>
        <div style={{ fontSize: 80, lineHeight: 1, animation: "pop .4s ease forwards" }} key={step}>{s.emoji}</div>
        <div className="fade-up" key={step + "t"} style={{ animationDelay: ".1s" }}>
          <h2 className="script" style={{ fontSize: 28, color: C.text, marginBottom: 14 }}>{s.title}</h2>
          <p style={{ color: C.textSec, fontSize: 15, lineHeight: 1.75, maxWidth: 300 }}>{s.body}</p>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="btn-primary" onClick={() => step < slides.length - 1 ? setStep(p => p + 1) : onDone()}>{step < slides.length - 1 ? "Continue" : "Get Started →"}</button>
        {step < slides.length - 1 && <button className="btn-ghost" onClick={onDone}>Skip</button>}
      </div>
    </div>
  );
};

// ─── AUTH ─────────────────────────────────────────────────────────────────────
const AuthScreen = ({ onDone }: { onDone: () => void }) => {
  const [mode, setMode] = useState<"login" | "register">("login"), [loading, setLoad] = useState(false);
  const [email, setEmail] = useState(""), [pass, setPass] = useState(""), [err, setErr] = useState(""), [anon, setAnon] = useState(false);
  const submit = () => {
    if (!email) { setErr("Email is required"); return; }
    if (pass.length < 6) { setErr("Password must be 6+ characters"); return; }
    setErr(""); setLoad(true); setTimeout(() => { setLoad(false); onDone(); }, 1100);
  };
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", padding: "32px 28px" }}>
      <div style={{ marginTop: 48, marginBottom: 36 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ width: 36, height: 36, background: C.card, border: `1px solid ${C.goldBdr}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="shield" size={18} color={C.teal} /></div>
          <span className="script" style={{ fontSize: 16, color: C.tealDark }}>StorageConnection</span>
        </div>
        <h1 className="script" style={{ fontSize: 32, color: C.text }}>{mode === "login" ? "Welcome back." : "Join the mission."}</h1>
        <div style={{ height: 2, width: 80, margin: "10px 0 12px", background: `linear-gradient(90deg,${C.teal},transparent)` }} />
        <p style={{ color: C.textSec, fontSize: 14 }}>{mode === "login" ? "Your search never stopped." : "Every upload matters."}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        {mode === "register" && <input placeholder="Display name (or stay anonymous)" />}
        <input type="email" placeholder="Email address" value={email} onChange={e => { setEmail(e.target.value); setErr(""); }} />
        <input type="password" placeholder="Password" value={pass} onChange={e => { setPass(e.target.value); setErr(""); }} />
        {mode === "register" && (
          <div onClick={() => setAnon(v => !v)} style={{ background: C.card, border: `1px solid ${anon ? C.goldBdr : C.borderMid}`, borderRadius: 12, padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
            <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${anon ? C.gold : C.borderMid}`, background: anon ? C.goldBg : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s" }}>
              {anon && <Icon name="check" size={11} color={C.gold} />}
            </div>
            <div><div style={{ fontSize: 14, color: C.text }}>Stay fully anonymous</div><div style={{ fontSize: 12, color: C.textMut }}>We'll generate a private alias</div></div>
          </div>
        )}
        {err && <div style={{ background: C.redBg, border: `1px solid ${C.redBdr}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: C.red }}>{err}</div>}
        <button className="btn-primary" style={{ marginTop: 8 }} onClick={submit} disabled={loading}>{loading ? "Just a moment…" : mode === "login" ? "Sign In" : "Create Account"}</button>
        <p style={{ textAlign: "center", color: C.textMut, fontSize: 13 }}>{mode === "login" ? "Don't have an account? " : "Already a member? "}<span style={{ color: C.tealDark, cursor: "pointer", fontWeight: 500 }} onClick={() => setMode(m => m === "login" ? "register" : "login")}>{mode === "login" ? "Join us" : "Sign in"}</span></p>
        <div style={{ position: "relative", textAlign: "center", margin: "4px 0" }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: C.border }} />
          <span style={{ position: "relative", background: "rgba(245,232,212,0.9)", padding: "0 14px", color: C.textDim, fontSize: 12 }}>or</span>
        </div>
        <button className="btn-ghost" onClick={onDone}>Continue as Anonymous Guest</button>
      </div>
    </div>
  );
};

// ─── HOME ─────────────────────────────────────────────────────────────────────
const HomeScreen = ({ onItemPress, onSearch }: { onItemPress: (item: Item) => void; onSearch: () => void }) => {
  const [filter, setFilter] = useState("All"), [q, setQ] = useState("");
  const filters = ["All", "Photos", "Jewelry", "Military", "Albums", "Heirlooms"];
  const catMap: Record<string, string> = { Photos: "portrait", Jewelry: "jewelry", Military: "military", Albums: "album", Heirlooms: "heirloom" };
  const filtered = ITEMS.filter(i => {
    if (filter !== "All" && i.category !== catMap[filter]) return false;
    if (q) return i.title.toLowerCase().includes(q.toLowerCase()) || i.tags.join(" ").includes(q.toLowerCase());
    return true;
  });
  return (
    <div style={{ paddingBottom: 90 }}>
      <PageHeader
        title="Discover Items"
        subtitle="Friday, May 16"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={onSearch} style={{ width: 38, height: 38, background: C.card, border: `1px solid ${C.border}`, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Icon name="filter" size={16} color={C.textSec} /></button>
            <div style={{ position: "relative" }}>
              <div style={{ width: 38, height: 38, background: C.card, border: `1px solid ${C.border}`, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Icon name="bell" size={18} color={C.textSec} /></div>
              <div style={{ position: "absolute", top: 2, right: 2, width: 8, height: 8, background: C.gold, borderRadius: "50%", border: "1.5px solid rgba(245,232,212,0.9)" }} />
            </div>
          </div>
        }
      />
      <div style={{ padding: "0 20px 14px" }}>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}><Icon name="search" size={16} color={C.textDim} /></div>
          <input placeholder="Search by name, location, type…" style={{ paddingLeft: 42 }} value={q} onChange={e => setQ(e.target.value)} />
        </div>
      </div>
      {/* Stats row — like the template's Activity/Projects/Users cards */}
      <div style={{ padding: "0 20px", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {[{ n: "18,432", l: "Items Found", ic: "🔍" }, { n: "2,847", l: "Reunited", ic: "🤝" }, { n: "94%", l: "AI Accuracy", ic: "🤖" }].map(s => (
            <div key={s.l} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "10px 8px", textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.teal}88,transparent)` }} />
              <div style={{ fontSize: 16, marginBottom: 2 }}>{s.ic}</div>
              <div className="script" style={{ fontSize: 16, color: C.gold }}>{s.n}</div>
              <div style={{ fontSize: 10, color: C.textMut, marginTop: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "0 20px", marginBottom: 16, overflowX: "auto", scrollbarWidth: "none" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? C.teal : C.card, color: filter === f ? "#fff" : C.textSec, border: `1px solid ${filter === f ? C.teal : C.borderMid}`, borderRadius: 99, padding: "7px 16px", fontSize: 13, fontWeight: filter === f ? 600 : 400, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'DM Sans',sans-serif", transition: "all .2s" }}>{f}</button>
        ))}
      </div>
      {/* Recovery stories */}
      <div style={{ padding: "0 20px", marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <h3 className="script" style={{ fontSize: 18, color: C.text }}>Recovery Stories</h3>
          <span style={{ fontSize: 12, color: C.teal, cursor: "pointer" }}>View all →</span>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", scrollbarWidth: "none", paddingBottom: 4 }}>
          {STORIES.map(s => (
            <div key={s.id} className="story-card">
              <div style={{ height: 85, background: `linear-gradient(135deg,${s.color}44,${s.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, position: "relative" }}>
                {s.emoji}
                <div style={{ position: "absolute", top: 7, right: 7, background: C.tealBg, border: `1px solid ${C.tealBdr}`, borderRadius: 99, padding: "2px 7px", fontSize: 10, color: C.teal, fontWeight: 600 }}>RETURNED</div>
              </div>
              <div style={{ padding: "9px 10px", background: C.card, border: `1px solid ${C.border}`, borderTop: "none", borderRadius: "0 0 16px 16px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: C.textMut, marginTop: 3 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {filtered.some(i => i.urgent) && (
        <div style={{ margin: "0 20px 16px", background: C.goldBg, border: `1px solid ${C.goldBdr}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <span style={{ fontSize: 22 }}>⚡</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.gold }}>{filtered.filter(i => i.urgent).length} Urgent Matches Near You</div>
            <div style={{ fontSize: 12, color: C.textSec }}>Items may be resold within 48h</div>
          </div>
        </div>
      )}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 20px", color: C.textMut }}><div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div><p>No items match your search.</p></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "0 20px" }}>
          {filtered.map((item, i) => (
            <div key={item.id} className="card card-pressable fade-up" style={{ animationDelay: `${i * .07}s` }} onClick={() => onItemPress(item)}>
              <ItemVisual category={item.category} />
              <div style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                      {item.urgent && <span style={{ background: C.redBg, border: `1px solid ${C.redBdr}`, color: C.red, fontSize: 10, padding: "2px 8px", borderRadius: 99, fontWeight: 700 }}>URGENT</span>}
                      <span style={{ background: C.tealBg, border: `1px solid ${C.tealBdr}`, color: C.teal, fontSize: 10, padding: "2px 8px", borderRadius: 99 }}>{item.type}</span>
                    </div>
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{item.title}</h3>
                  </div>
                  <div style={{ textAlign: "right", marginLeft: 12 }}>
                    <div className="script" style={{ fontSize: 22, color: confColor(item.confidence) }}>{item.confidence}%</div>
                    <div style={{ fontSize: 10, color: C.textMut }}>match</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6, marginBottom: 10 }}>{item.desc}</p>
                <ConfBar value={item.confidence} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4, color: C.textMut, fontSize: 12 }}><Icon name="pin" size={12} color={C.textMut} />{item.location} · {item.distance}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4, color: C.textMut, fontSize: 12 }}><Icon name="user" size={12} color={C.textMut} />{item.uploader}</span>
                </div>
                <div style={{ display: "flex", gap: 6, marginTop: 9, flexWrap: "wrap" }}>
                  {item.tags.map(t => <span key={t} className="badge-chip">#{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── ITEM DETAIL ──────────────────────────────────────────────────────────────
const ItemDetail = ({ item, onBack, onChat, onClaim }: { item: Item; onBack: () => void; onChat: () => void; onClaim: () => void }) => {
  const tier = trustTier(item.trust);
  const [claimed, setClaimed] = useState(false), [saved, setSaved] = useState(false);
  const aiRows = [{ label: "Face Similarity", val: item.face, icon: "👤", show: item.face > 0 }, { label: "Object Match", val: item.object, icon: "🖼️", show: true }, { label: "Text Extraction", val: item.text, icon: "📝", show: true }, { label: "Geo Relevance", val: item.geo, icon: "📍", show: true }].filter(r => r.show);
  const related = ITEMS.filter(i => i.id !== item.id && i.confidence >= 60).slice(0, 3);
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ position: "relative" }}>
        <ItemVisual category={item.category} size="full" />
        <button onClick={onBack} style={{ position: "absolute", top: 16, left: 16, width: 40, height: 40, background: "rgba(255,250,236,0.90)", border: `1px solid ${C.borderMid}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(6px)" }}><Icon name="back" size={18} color={C.text} /></button>
        <button onClick={() => setSaved(v => !v)} style={{ position: "absolute", top: 16, right: 60, width: 40, height: 40, background: "rgba(255,250,236,0.90)", border: `1px solid ${saved ? C.goldBdr : C.borderMid}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(6px)" }}><Icon name="bookmark" size={16} color={saved ? C.gold : C.textSec} /></button>
        <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,250,236,0.90)", border: `1px solid ${C.borderMid}`, borderRadius: 10, padding: "6px 12px", fontSize: 13, backdropFilter: "blur(6px)" }}><span className="script" style={{ color: confColor(item.confidence), fontSize: 16 }}>{item.confidence}%</span><span style={{ color: C.textMut }}> match</span></div>
      </div>
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          {item.urgent && <span style={{ background: C.redBg, border: `1px solid ${C.redBdr}`, color: C.red, fontSize: 10, padding: "2px 8px", borderRadius: 99, fontWeight: 700 }}>URGENT</span>}
          <span style={{ background: C.tealBg, color: C.teal, fontSize: 11, padding: "2px 9px", borderRadius: 99, border: `1px solid ${C.tealBdr}` }}>{item.type}</span>
        </div>
        <h2 className="script" style={{ fontSize: 26, color: C.text, marginBottom: 6 }}>{item.title}</h2>
        <div style={{ height: 2, width: 60, marginBottom: 12, background: `linear-gradient(90deg,${C.teal},transparent)` }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, color: C.textSec, fontSize: 13, flexWrap: "wrap" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="pin" size={13} color={C.textSec} />{item.location}</span>
          <span style={{ color: C.textDim }}>·</span><span>{item.distance} away</span>
          <span style={{ color: C.textDim }}>·</span><span>{item.time}</span>
        </div>
        <p style={{ color: C.textSec, fontSize: 14, lineHeight: 1.8, marginBottom: 18 }}>{item.desc}</p>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 18, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div style={{ width: 30, height: 30, background: C.tealBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="ai" size={15} color={C.teal} /></div>
            <div><div className="script" style={{ fontSize: 15, color: C.teal }}>AI Recognition Report</div><div style={{ fontSize: 11, color: C.textMut }}>Combined score: {item.confidence}%</div></div>
          </div>
          {aiRows.map(r => (
            <div key={r.label} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textMut, marginBottom: 4 }}><span>{r.icon} {r.label}</span><span style={{ color: confColor(r.val), fontWeight: 600 }}>{r.val}%</span></div>
              <div style={{ height: 4, background: C.border, borderRadius: 99 }}><div style={{ height: "100%", width: `${r.val}%`, borderRadius: 99, background: `linear-gradient(90deg,${confColor(r.val)}88,${confColor(r.val)})` }} /></div>
            </div>
          ))}
        </div>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14, marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 46, height: 46, background: C.cardInner, borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${tier.color}55`, flexShrink: 0 }}><Icon name="user" size={22} color={tier.color} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{item.uploader}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}><span style={{ fontSize: 12, color: tier.color }}>{tier.label}</span><span style={{ color: C.textDim }}>·</span><span style={{ fontSize: 12, color: C.textMut }}>Trust {item.trust}/100</span></div>
          </div>
          <TrustRing score={item.trust} size={42} />
        </div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 18 }}>{item.tags.map(t => <span key={t} className="badge-chip">#{t}</span>)}</div>
        <div style={{ marginBottom: 20 }}>
          <h3 className="script" style={{ fontSize: 18, color: C.text, marginBottom: 10 }}>Similar Matches</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {related.map(m => (
              <div key={m.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                <div style={{ width: 40, height: 40, background: `${ITEM_COLORS[m.category] || "#c9925a"}33`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ITEM_EMOJIS[m.category]}</div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{m.title}</div><div style={{ fontSize: 12, color: C.textMut, marginTop: 2 }}>{m.distance} · {m.time}</div></div>
                <div className="script" style={{ fontSize: 15, color: confColor(m.confidence) }}>{m.confidence}%</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button className="btn-primary" onClick={onChat}>💬  Message Finder Anonymously</button>
          <button className="btn-ghost" onClick={() => { setClaimed(v => !v); if (!claimed && onClaim) onClaim(); }} style={{ borderColor: claimed ? C.tealBdr : undefined, color: claimed ? C.teal : undefined }}>
            {claimed ? "✅  Ownership Claim Submitted" : "🛡️  Submit Ownership Claim"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── UPLOAD ───────────────────────────────────────────────────────────────────
const UploadScreen = () => {
  const [step, setStep] = useState(0), [uploaded, setUploaded] = useState(false), [scanning, setScanning] = useState(false), [done, setDone] = useState(false);
  const [desc, setDesc] = useState(""), [loc, setLoc] = useState(""), [cat, setCat] = useState<string | null>(null), [urgent, setUrgent] = useState(false);
  const handleUpload = () => { setUploaded(true); setScanning(true); setTimeout(() => { setScanning(false); setStep(1); }, 2200); };
  const handleSubmit = () => { if (!desc || !loc) return; setStep(2); setTimeout(() => setDone(true), 1600); };
  const reset = () => { setStep(0); setUploaded(false); setDone(false); setDesc(""); setLoc(""); setCat(null); setUrgent(false); };
  if (step === 2) return (
    <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
      {!done ? (
        <><div style={{ width: 60, height: 60, border: `3px solid ${C.tealBdr}`, borderTopColor: C.teal, borderRadius: "50%", animation: "spin 1s linear infinite", marginBottom: 20 }} /><p style={{ color: C.textSec }}>Running AI analysis…</p><p style={{ color: C.textMut, fontSize: 12, marginTop: 6 }}>Scanning faces, objects, and text</p></>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", animation: "pop .35s ease forwards" }}>
          <div style={{ width: 80, height: 80, background: C.tealBg, border: `2px solid ${C.tealBdr}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}><Icon name="check" size={36} color={C.teal} /></div>
          <h2 className="script" style={{ fontSize: 26, color: C.text, marginBottom: 10 }}>Upload Complete!</h2>
          <p style={{ color: C.textSec, lineHeight: 1.7, maxWidth: 260, marginBottom: 24 }}>AI found <strong style={{ color: C.tealDark }}>3 potential matches</strong>. We'll notify you as more uploads arrive.</p>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "14px 20px", marginBottom: 24, width: "100%", maxWidth: 280 }}>
            {[["Face scan", "1 face · 91% conf.", "✅"], ["Objects", "Photo album, frame", "✅"], ["Text found", "'Summer 1987, love Mom'", "✅"], ["Matches", "3 found", "🔍"]].map(([k, v, ic]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 7 }}><span style={{ color: C.textMut }}>{k}</span><span style={{ color: C.text }}>{ic} {v}</span></div>
            ))}
          </div>
          <button className="btn-primary" style={{ maxWidth: 240 }} onClick={reset}>Upload Another Item</button>
        </div>
      )}
    </div>
  );
  return (
    <div style={{ paddingBottom: 90 }}>
      <PageHeader title="Upload an Item" subtitle="Help reunite someone with what was lost" />
      <div style={{ padding: "0 20px" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
          {["Photo", "Details", "Submit"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: i <= step ? C.teal : C.card, border: `2px solid ${i <= step ? C.teal : C.borderMid}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: i <= step ? "#fff" : C.textMut, fontWeight: 700, transition: "all .3s" }}>
                  {i < step ? <Icon name="check" size={13} color="#fff" /> : i + 1}
                </div>
                <div style={{ fontSize: 11, color: i <= step ? C.teal : C.textDim, marginTop: 5 }}>{s}</div>
              </div>
              {i < 2 && <div style={{ height: 1, flex: 1, background: i < step ? C.tealBdr : C.border, marginBottom: 20, transition: "background .3s" }} />}
            </div>
          ))}
        </div>
        {step === 0 && (
          <div className="fade-up">
            {!uploaded ? (
              <><div style={{ background: C.card, border: `2px dashed ${C.borderMid}`, borderRadius: 18, padding: 32, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: 16 }}>
                <div style={{ width: 56, height: 56, background: C.cardInner, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><Icon name="upload" size={26} color={C.textMut} /></div>
                <p style={{ color: C.textSec, fontSize: 14, marginBottom: 6 }}>Drag & drop or choose a photo</p><p style={{ color: C.textDim, fontSize: 12 }}>JPG, PNG · Max 20MB</p>
              </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-ghost" onClick={handleUpload} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="camera" size={16} color={C.textSec} /> Camera</button>
                  <button className="btn-ghost" onClick={handleUpload} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="img" size={16} color={C.textSec} /> Gallery</button>
                </div></>
            ) : (
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, overflow: "hidden" }}>
                <div style={{ position: "relative", height: 180, background: "linear-gradient(135deg,#c9925a44,#c9925a77)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 60 }}>🖼️</span>{scanning && <div className="scanner-overlay" />}
                </div>
                <div style={{ padding: 16 }}>
                  {scanning ? (<div style={{ display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 18, height: 18, border: `2px solid ${C.tealBdr}`, borderTopColor: C.teal, borderRadius: "50%", animation: "spin 1s linear infinite", flexShrink: 0 }} /><span style={{ fontSize: 13, color: C.teal }}>AI analyzing image…</span></div>) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                      {[["Faces detected", "1 face · 91% conf.", "✅"], ["Objects", "Photo album, frame", "✅"], ["Text found", "'Summer 1987, love Mom'", "✅"]].map(([k, v, ic]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textMut }}>{k}</span><span style={{ color: C.text }}>{ic} {v}</span></div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
        {step === 1 && (
          <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div><label style={{ fontSize: 13, color: C.textSec, marginBottom: 7, display: "block" }}>Description *</label><textarea rows={3} placeholder="Describe what you found — names, dates, emotional context helps…" value={desc} onChange={e => setDesc(e.target.value)} /></div>
            <div><label style={{ fontSize: 13, color: C.textSec, marginBottom: 7, display: "block" }}>Where was it found? *</label><input placeholder="City, State (e.g. Phoenix, AZ)" value={loc} onChange={e => setLoc(e.target.value)} /></div>
            <div>
              <label style={{ fontSize: 13, color: C.textSec, marginBottom: 10, display: "block" }}>Item category</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Photo/Album", "Jewelry", "Military", "Documents", "Trophy", "Heirloom", "Other"].map(c => (
                  <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? C.tealBg : C.card, border: `1px solid ${cat === c ? C.tealBdr : C.borderMid}`, borderRadius: 99, padding: "7px 14px", fontSize: 13, color: cat === c ? C.teal : C.textSec, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .2s" }}>{c}</button>
                ))}
              </div>
            </div>
            <div onClick={() => setUrgent(v => !v)} style={{ background: C.card, border: `1px solid ${urgent ? C.redBdr : C.borderMid}`, borderRadius: 12, padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${urgent ? C.red : C.borderMid}`, background: urgent ? C.redBg : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{urgent && <Icon name="check" size={11} color={C.red} />}</div>
              <div><div style={{ fontSize: 14, color: C.text }}>Mark as Urgent</div><div style={{ fontSize: 12, color: C.textMut }}>This item may be discarded or resold soon</div></div>
            </div>
            <button className="btn-primary" onClick={handleSubmit} disabled={!desc || !loc} style={{ marginTop: 4 }}>Submit & Find Matches →</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── CHAT LIST ────────────────────────────────────────────────────────────────
const ChatListScreen = ({ onOpenRoom }: { onOpenRoom: (room: ChatRoom) => void }) => (
  <div style={{ paddingBottom: 90 }}>
    <PageHeader title="Messages" subtitle="Anonymous & encrypted" right={<div style={{ background: C.goldBg, border: `1px solid ${C.goldBdr}`, borderRadius: 99, padding: "4px 12px", fontSize: 12, color: C.gold }}>{CHAT_ROOMS.reduce((a, r) => a + r.unread, 0)} unread</div>} />
    <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 3 }}>
      {CHAT_ROOMS.map((room, i) => (
        <div key={room.id} className="fade-up" style={{ animationDelay: `${i * .07}s`, background: C.card, border: `1px solid ${room.unread ? C.goldBdr : C.border}`, borderRadius: 16, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", cursor: "pointer", transition: "all .2s" }} onClick={() => onOpenRoom(room)}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ width: 48, height: 48, background: C.cardInner, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.borderMid}` }}><Icon name="user" size={22} color={C.gold} /></div>
            {room.online && <div style={{ position: "absolute", bottom: 2, right: 2, width: 10, height: 10, background: C.teal, borderRadius: "50%", border: "2px solid rgba(255,248,224,0.97)" }} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{room.name}</span><span style={{ fontSize: 11, color: C.textDim }}>{room.time}</span></div>
            <div style={{ fontSize: 12, color: C.teal, marginBottom: 3 }}>{room.match}% match · {room.item}</div>
            <div style={{ fontSize: 13, color: C.textMut, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{room.lastMsg}</div>
          </div>
          {room.unread > 0 && <div style={{ width: 20, height: 20, background: C.gold, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#2a1a06", flexShrink: 0 }}>{room.unread}</div>}
        </div>
      ))}
    </div>
    <div style={{ marginTop: 20, textAlign: "center", color: C.textDim, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
      <Icon name="lock" size={13} color={C.textDim} />End-to-end encrypted
    </div>
  </div>
);

// ─── CHAT ROOM ────────────────────────────────────────────────────────────────
const ChatRoom = ({ room, onBack }: { room: ChatRoom | null; onBack: () => void }) => {
  const [msgs, setMsgs] = useState(MESSAGES_INIT), [input, setInput] = useState(""), [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const REPLIES = ["Thank you for sharing that. I'll check all the photos more carefully and send higher-res scans.", "I can submit the verification documents if that helps confirm.", "That's wonderful — I'm really glad we connected through this platform.", "Let me know what other details you remember. Every clue helps."];
  const [ri, setRi] = useState(0);
  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { id: Date.now(), text: input, sent: true, time: "Now" }]);
    setInput(""); setTyping(true);
    setTimeout(() => { setTyping(false); setMsgs(m => [...m, { id: Date.now() + 1, text: REPLIES[ri % REPLIES.length], sent: false, time: "Now" }]); setRi(i => i + 1); }, 1800 + Math.random() * 600);
  };
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 60px)" }}>
      <div style={{ padding: "14px 16px", background: C.nav, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><Icon name="back" size={20} color={C.textSec} /></button>
        <div style={{ width: 40, height: 40, background: C.cardInner, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.borderMid}` }}><Icon name="user" size={20} color={C.gold} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{room?.name || "Anonymous_Finder_7"}</div>
          <div style={{ fontSize: 12, color: C.teal, display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: "50%", background: C.teal }} />Online · Trust 87</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, background: C.cardInner, border: `1px solid ${C.border}`, borderRadius: 99, padding: "4px 10px", fontSize: 11, color: C.textMut }}><Icon name="lock" size={11} color={C.gold} />Encrypted</div>
      </div>
      <div style={{ padding: "10px 16px", background: C.cardAlt, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{ width: 32, height: 32, background: "rgba(201,146,90,0.22)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🖼️</div>
        <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 12, color: C.textSec, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Discussing: <span style={{ color: C.gold }}>{room?.item || "Family Portrait — 1987"}</span></div><div style={{ fontSize: 11, color: C.textDim }}>{room?.match || 94}% match</div></div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ textAlign: "center", fontSize: 11, color: C.textDim, marginBottom: 8 }}>End-to-end encrypted · Today</div>
        {msgs.map(m => (
          <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: m.sent ? "flex-end" : "flex-start" }}>
            <div className={`msg-bubble ${m.sent ? "sent" : "recv"}`}>{m.text}</div>
            <span style={{ fontSize: 11, color: C.textDim, marginTop: 3 }}>{m.time}</span>
          </div>
        ))}
        {typing && <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "11px 15px", background: C.cardInner, borderRadius: 18, borderBottomLeftRadius: 4, width: "fit-content", border: `1px solid ${C.border}` }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, background: C.textDim, borderRadius: "50%", animation: `floatDot 1s ease ${i * .2}s infinite` }} />)}</div>}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "12px 16px", background: C.nav, borderTop: `1px solid ${C.border}`, display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
        <input placeholder="Type a message…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} style={{ flex: 1 }} />
        <button onClick={send} style={{ width: 44, height: 44, background: input.trim() ? C.teal : C.card, border: `1px solid ${input.trim() ? C.teal : C.borderMid}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .2s", flexShrink: 0 }}><Icon name="send" size={17} color={input.trim() ? "#fff" : C.textDim} /></button>
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
const NotificationsScreen = () => {
  const [notifs, setNotifs] = useState(NOTIFS);
  const unread = notifs.filter(n => !n.read).length;
  return (
    <div style={{ paddingBottom: 90 }}>
      <PageHeader title="Notifications" subtitle={unread > 0 ? `${unread} unread` : "All caught up ✓"} right={unread > 0 ? <button onClick={() => setNotifs(n => n.map(x => ({ ...x, read: true })))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: C.teal }}>Mark all read</button> : undefined} />
      <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 3 }}>
        {notifs.map((n, i) => (
          <div key={n.id} className="fade-up" style={{ animationDelay: `${i * .06}s`, background: C.card, border: `1px solid ${n.read ? C.border : C.goldBdr}`, borderRadius: 16, padding: "14px 16px", display: "flex", gap: 13, alignItems: "flex-start", cursor: "pointer" }} onClick={() => setNotifs(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x))}>
            <div style={{ width: 44, height: 44, background: n.read ? C.cardInner : C.goldBg, borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{n.icon}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: n.read ? C.textSec : C.text }}>{n.title}</div><div style={{ fontSize: 13, color: C.textMut, marginTop: 3, lineHeight: 1.5 }}>{n.desc}</div><div style={{ fontSize: 11, color: C.textDim, marginTop: 5 }}>{n.time}</div></div>
            {!n.read && <div style={{ width: 8, height: 8, background: C.gold, borderRadius: "50%", flexShrink: 0, marginTop: 5 }} />}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── SEARCH ───────────────────────────────────────────────────────────────────
const SearchScreen = ({ onBack, onItemPress }: { onBack: () => void; onItemPress: (item: Item) => void }) => {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100); }, []);
  const results = q.length > 1 ? ITEMS.filter(i => i.title.toLowerCase().includes(q.toLowerCase()) || i.tags.join(" ").includes(q.toLowerCase()) || i.location.toLowerCase().includes(q.toLowerCase())) : [];
  const recent = ["family portrait 1980s", "military medals Vietnam", "wedding ring engraved"];
  return (
    <div style={{ padding: "20px 20px 90px" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><Icon name="back" size={22} color={C.textSec} /></button>
        <div style={{ flex: 1, position: "relative" }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}><Icon name="search" size={16} color={C.textDim} /></div>
          <input ref={inputRef} placeholder="Search items, names, locations…" style={{ paddingLeft: 42 }} value={q} onChange={e => setQ(e.target.value)} />
        </div>
        {q && <button onClick={() => setQ("")} style={{ background: "none", border: "none", cursor: "pointer" }}><Icon name="x" size={18} color={C.textMut} /></button>}
      </div>
      {!q && (
        <>
          <div style={{ marginBottom: 22 }}>
            <h3 className="script" style={{ fontSize: 18, color: C.text, marginBottom: 12 }}>Categories</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Photos", "Jewelry", "Military", "Albums", "Documents", "Heirlooms"].map(c => (
                <button key={c} style={{ background: C.card, border: `1px solid ${C.borderMid}`, borderRadius: 99, padding: "8px 16px", fontSize: 13, color: C.textSec, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{c}</button>
              ))}
            </div>
          </div>
          <h3 className="script" style={{ fontSize: 18, color: C.text, marginBottom: 12 }}>Recent Searches</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {recent.map(r => <div key={r} onClick={() => setQ(r)} className="search-result-item"><Icon name="search" size={16} color={C.textMut} /><span style={{ fontSize: 14, color: C.textSec }}>{r}</span></div>)}
          </div>
        </>
      )}
      {results.length > 0 && (
        <div>
          <p style={{ fontSize: 13, color: C.textMut, marginBottom: 14 }}>{results.length} results for "{q}"</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {results.map(item => (
              <div key={item.id} className="search-result-item" onClick={() => onItemPress(item)}>
                <div style={{ width: 50, height: 50, background: `${ITEM_COLORS[item.category] || "#c9925a"}33`, borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{ITEM_EMOJIS[item.category]}</div>
                <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 14, fontWeight: 600, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</div><div style={{ fontSize: 12, color: C.textMut, marginTop: 2 }}>{item.location} · {item.distance}</div></div>
                <div className="script" style={{ fontSize: 15, color: confColor(item.confidence) }}>{item.confidence}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {q.length > 1 && results.length === 0 && <div style={{ textAlign: "center", padding: "48px 20px", color: C.textMut }}><div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div><p>No results for "{q}"</p></div>}
    </div>
  );
};

// ─── PROFILE ──────────────────────────────────────────────────────────────────
const ProfileScreen = () => {
  const score = 87, tier = trustTier(score);
  const [tab, setTab] = useState("overview");
  const badges = [{ icon: "🛡️", label: "Trusted Finder", desc: "First successful match" }, { icon: "🏅", label: "Community Hero", desc: "Returned 5+ items" }, { icon: "✅", label: "Verified Returner", desc: "Completed verified return" }];
  const menuItems = [{ label: "Saved Searches", icon: "bookmark" }, { label: "Notification Preferences", icon: "bell" }, { label: "Privacy & Anonymous Mode", icon: "lock" }, { label: "Verification Documents", icon: "shield" }, { label: "Help & Support", icon: "info" }];
  const r = 46, circ = 2 * Math.PI * r;
  return (
    <div style={{ paddingBottom: 90 }}>
      <PageHeader title="Profile" subtitle="Anonymous_Finder_7" />
      <div style={{ padding: "0 20px" }}>
        <div style={{ background: "linear-gradient(135deg,rgba(255,250,236,0.92),rgba(255,242,210,0.88))", border: `1px solid ${C.borderMid}`, borderRadius: 20, padding: 22, marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${C.teal},transparent)` }} />
          <div style={{ width: 76, height: 76, background: C.cardInner, borderRadius: "50%", border: `2px solid ${tier.color}66`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", position: "relative" }} className="pulse-glow">
            <Icon name="user" size={34} color={tier.color} />
            <div style={{ position: "absolute", bottom: 4, right: 4, width: 16, height: 16, background: C.teal, borderRadius: "50%", border: "2px solid rgba(255,248,224,0.97)" }} />
          </div>
          <h2 className="script" style={{ fontSize: 22, color: C.text }}>Anonymous_Finder_7</h2>
          <p style={{ fontSize: 13, color: C.textMut, marginTop: 3 }}>Member since Jan 2024 · Phoenix, AZ</p>
          <div style={{ margin: "18px auto", width: 110, height: 110, position: "relative" }}>
            <svg viewBox="0 0 110 110" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="55" cy="55" r={r} fill="none" stroke={C.border} strokeWidth="9" />
              <circle cx="55" cy="55" r={r} fill="none" stroke={tier.color} strokeWidth="9" strokeDasharray={`${(score / 100) * circ} ${circ}`} strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div className="script" style={{ fontSize: 28, color: tier.color }}>{score}</div>
              <div style={{ fontSize: 10, color: C.textMut, letterSpacing: ".08em" }}>TRUST</div>
            </div>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: `${tier.color}18`, border: `1px solid ${tier.color}55`, borderRadius: 99, padding: "6px 16px", fontSize: 13, color: tier.color, fontWeight: 600 }}><Icon name="shield" size={13} color={tier.color} /> {tier.label} Member</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[{ n: 24, l: "Uploads" }, { n: 8, l: "Matches" }, { n: 3, l: "Reunited" }].map(s => (
            <div key={s.l} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 10px", textAlign: "center" }}>
              <div className="script" style={{ fontSize: 24, color: C.gold }}>{s.n}</div>
              <div style={{ fontSize: 11, color: C.textMut, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 4, marginBottom: 16 }}>
          {["overview", "badges", "activity"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "8px", background: tab === t ? C.cardInner : "transparent", border: `1px solid ${tab === t ? C.borderMid : "transparent"}`, borderRadius: 9, fontSize: 13, color: tab === t ? C.text : C.textMut, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .2s", textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {menuItems.map(s => (
              <div key={s.label} style={{ padding: "14px 16px", background: C.card, borderRadius: 12, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", color: C.text, fontSize: 14, border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 34, height: 34, background: C.cardInner, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={s.icon} size={16} color={C.teal} /></div><span>{s.label}</span></div>
                <Icon name="arrow" size={15} color={C.textDim} />
              </div>
            ))}
            <div style={{ padding: "14px 16px", background: C.card, borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, border: `1px solid ${C.border}`, color: C.red, fontSize: 14 }}>
              <div style={{ width: 34, height: 34, background: C.redBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="x" size={16} color={C.red} /></div>Sign Out
            </div>
          </div>
        )}
        {tab === "badges" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {badges.map(b => (
              <div key={b.label} style={{ background: C.card, border: `1px solid ${C.goldBdr}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 48, height: 48, background: C.goldBg, border: `1px solid ${C.goldBdr}`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{b.icon}</div>
                <div><div className="script" style={{ fontSize: 16, color: C.gold }}>{b.label}</div><div style={{ fontSize: 12, color: C.textMut, marginTop: 3 }}>{b.desc}</div></div>
              </div>
            ))}
            <div style={{ textAlign: "center", padding: 20, color: C.textDim, fontSize: 13, border: `1px dashed ${C.borderMid}`, borderRadius: 14 }}>2 more badges to unlock 🏆</div>
          </div>
        )}
        {tab === "activity" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[{ t: "Uploaded 'Wedding Ring + Locket'", s: "5h ago", ic: "📤" }, { t: "Match found: Family Portrait 1987", s: "3h ago", ic: "🔍" }, { t: "Chat started with Anonymous_Finder_7", s: "2h ago", ic: "💬" }, { t: "Badge earned: Trusted Finder", s: "1d ago", ic: "🏅" }, { t: "Saved search created", s: "2d ago", ic: "🔖" }].map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px 14px", background: C.card, border: `1px solid ${C.border}`, borderRadius: 12 }}>
                <span style={{ fontSize: 18 }}>{a.ic}</span>
                <div><div style={{ fontSize: 13, color: C.text }}>{a.t}</div><div style={{ fontSize: 11, color: C.textDim, marginTop: 3 }}>{a.s}</div></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── VERIFICATION MODAL ───────────────────────────────────────────────────────
const VerificationModal = ({ onClose }: { onClose: () => void }) => {
  const [step, setStep] = useState(0), [statement, setStatement] = useState(""), [submitting, setSubmitting] = useState(false);
  const submit = () => { setSubmitting(true); setTimeout(() => { setSubmitting(false); setStep(2); }, 1200); };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div style={{ width: 40, height: 4, background: C.borderMid, borderRadius: 2, margin: "0 auto 20px" }} />
        {step === 0 && (<>
          <h3 className="script" style={{ fontSize: 22, color: C.text, marginBottom: 8 }}>Submit Ownership Claim</h3>
          <div style={{ height: 2, width: 60, marginBottom: 14, background: `linear-gradient(90deg,${C.teal},transparent)` }} />
          <p style={{ fontSize: 13, color: C.textMut, marginBottom: 20, lineHeight: 1.6 }}>Describe how this item belongs to you. Our team will review and the finder will be notified.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div><label style={{ fontSize: 12, color: C.textSec, marginBottom: 7, display: "block" }}>Your statement *</label><textarea rows={4} placeholder="This item was my grandmother's. She stored it at this facility before passing in 2020…" value={statement} onChange={e => setStatement(e.target.value)} /></div>
            <button className="btn-ghost" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="upload" size={15} color={C.textSec} /> Attach proof documents (optional)</button>
            <button className="btn-primary" onClick={() => setStep(1)} disabled={!statement.trim()}>Continue →</button>
          </div>
        </>)}
        {step === 1 && (<>
          <h3 className="script" style={{ fontSize: 22, color: C.text, marginBottom: 14 }}>Review & Submit</h3>
          <div style={{ background: C.cardInner, border: `1px solid ${C.borderMid}`, borderRadius: 14, padding: 14, marginBottom: 14 }}><p style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6 }}>{statement}</p></div>
          <div style={{ background: C.goldBg, border: `1px solid ${C.goldBdr}`, borderRadius: 12, padding: "12px 14px", marginBottom: 18, fontSize: 12, color: C.textSec }}>False claims may result in trust score penalties and account suspension.</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-ghost" style={{ flex: 1 }} onClick={() => setStep(0)}>Edit</button>
            <button onClick={submit} disabled={submitting} style={{ flex: 2, background: `linear-gradient(135deg,${C.gold},#e8c87a)`, border: "none", borderRadius: 14, color: "#2a1a06", fontWeight: 600, fontSize: 15, cursor: "pointer", padding: "14px" }}>{submitting ? "Submitting…" : "Submit Claim"}</button>
          </div>
        </>)}
        {step === 2 && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ width: 68, height: 68, background: C.tealBg, border: `2px solid ${C.tealBdr}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}><Icon name="check" size={30} color={C.teal} /></div>
            <h3 className="script" style={{ fontSize: 22, color: C.text, marginBottom: 8 }}>Claim Submitted!</h3>
            <p style={{ fontSize: 14, color: C.textSec, lineHeight: 1.7, maxWidth: 280, margin: "0 auto 22px" }}>Our team reviews within 24–48 hours. You'll be notified when there's an update.</p>
            <button className="btn-primary" onClick={onClose}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<"splash" | "onboarding" | "auth" | "main">("splash");
  const [tab, setTab] = useState("home");
  const [selectedItem, setItem] = useState<Item | null>(null);
  const [chatRoom, setChatRoom] = useState<ChatRoom | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  const tabs = [
    { id: "home", icon: "home", label: "Discover" },
    { id: "notifications", icon: "bell", label: "Alerts" },
    { id: "upload", icon: "upload", label: "Upload" },
    { id: "chat", icon: "chat", label: "Messages" },
    { id: "profile", icon: "user", label: "Profile" },
  ];

  const notifCount = NOTIFS.filter(n => !n.read).length;
  const switchTab = (t: string) => { setItem(null); setChatRoom(null); setShowSearch(false); setTab(t); };

  const renderContent = () => {
    if (showSearch) return <SearchScreen onBack={() => setShowSearch(false)} onItemPress={item => { setItem(item); setShowSearch(false); }} />;
    if (selectedItem) return <ItemDetail item={selectedItem} onBack={() => setItem(null)} onChat={() => { setChatRoom(CHAT_ROOMS[0]); setItem(null); setTab("chat"); }} onClaim={() => setShowVerify(true)} />;
    if (tab === "chat" && chatRoom) return <ChatRoom room={chatRoom} onBack={() => setChatRoom(null)} />;
    switch (tab) {
      case "home": return <HomeScreen onItemPress={setItem} onSearch={() => setShowSearch(true)} />;
      case "upload": return <UploadScreen />;
      case "chat": return <ChatListScreen onOpenRoom={r => setChatRoom(r)} />;
      case "notifications": return <NotificationsScreen />;
      case "profile": return <ProfileScreen />;
      default: return null;
    }
  };

  const showNav = !selectedItem && !showSearch && !(tab === "chat" && chatRoom);

  return (
    <>
      <GlobalStyle />
      {screen === "splash" && <SplashScreen onDone={() => setScreen("onboarding")} />}
      {screen === "onboarding" && <Onboarding onDone={() => setScreen("auth")} />}
      {screen === "auth" && <AuthScreen onDone={() => setScreen("main")} />}
      {screen === "main" && (
        <div className="app-shell">
          <div style={{ overflowY: "auto", height: "100vh" }}>{renderContent()}</div>
          {showNav && (
            <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: C.nav, backdropFilter: "blur(18px)", borderTop: `1px solid ${C.border}`, padding: "8px 4px 14px", display: "flex", justifyContent: "space-around", zIndex: 200 }}>
              {tabs.map(t => (
                <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => switchTab(t.id)}>
                  <div style={{ position: "relative" }}>
                    <Icon name={t.icon} size={23} color={tab === t.id ? C.gold : C.textMut} />
                    {t.id === "notifications" && notifCount > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: C.gold, borderRadius: "50%", border: `1.5px solid ${C.nav}` }} />}
                  </div>
                  <span style={{ fontSize: 10 }}>{t.label}</span>
                  {tab === t.id && <div className="nav-indicator" />}
                </button>
              ))}
            </div>
          )}
          {showVerify && <VerificationModal onClose={() => setShowVerify(false)} />}
        </div>
      )}
    </>
  );
}
