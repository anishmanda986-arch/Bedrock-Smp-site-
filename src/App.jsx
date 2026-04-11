
import { useState, useEffect, useRef, useCallback } from "react";

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');
:root {
  --bg:#030508; --bg2:#060a10; --bg3:#0a1018;
  --surface:#0d1520; --surface2:#111d2e;
  --border:#1a2d48; --border2:#1e3555;
  --accent:#00e5ff; --accent2:#0099bb;
  --green:#00ff99; --purple:#a855f7;
  --orange:#ff8800; --red:#ff2255; --gold:#ffd700;
  --text:#e0f0ff; --text2:#7aa0c4; --text3:#3a5a7a;
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{font-family:'Rajdhani',sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden;min-height:100vh;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:var(--bg2);}
::-webkit-scrollbar-thumb{background:var(--accent2);border-radius:3px;}

@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 20px var(--accent),0 0 40px rgba(0,229,255,0.2)}50%{box-shadow:0 0 35px var(--accent),0 0 70px rgba(0,229,255,0.4)}}
@keyframes particleRise{0%{transform:translateY(0) translateX(0);opacity:0}10%{opacity:0.6}90%{opacity:0.5}100%{transform:translateY(-100vh) translateX(30px);opacity:0}}
@keyframes numCount{from{opacity:0;transform:scale(0.6)}to{opacity:1;transform:scale(1)}}
@keyframes scanline{0%{top:-5%}100%{top:105%}}

.bg-stars{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(ellipse at 15% 45%,rgba(0,100,180,0.06) 0%,transparent 50%),
  radial-gradient(ellipse at 85% 20%,rgba(100,0,180,0.05) 0%,transparent 50%),
  radial-gradient(ellipse at 50% 80%,rgba(0,150,100,0.04) 0%,transparent 50%);}
.bg-stars::before{content:'';position:absolute;inset:0;
  background-image:
    radial-gradient(1px 1px at 8% 18%,rgba(255,255,255,0.5) 0%,transparent 100%),
    radial-gradient(1px 1px at 22% 55%,rgba(255,255,255,0.3) 0%,transparent 100%),
    radial-gradient(1.5px 1.5px at 38% 8%,rgba(200,230,255,0.6) 0%,transparent 100%),
    radial-gradient(1px 1px at 52% 72%,rgba(255,255,255,0.3) 0%,transparent 100%),
    radial-gradient(1px 1px at 67% 35%,rgba(255,255,255,0.4) 0%,transparent 100%),
    radial-gradient(1.5px 1.5px at 78% 85%,rgba(200,220,255,0.4) 0%,transparent 100%),
    radial-gradient(1px 1px at 91% 12%,rgba(255,255,255,0.5) 0%,transparent 100%),
    radial-gradient(1px 1px at 5% 92%,rgba(255,255,255,0.3) 0%,transparent 100%),
    radial-gradient(1px 1px at 44% 44%,rgba(255,255,255,0.4) 0%,transparent 100%),
    radial-gradient(1.5px 1.5px at 60% 60%,rgba(180,220,255,0.3) 0%,transparent 100%),
    radial-gradient(1px 1px at 33% 25%,rgba(255,255,255,0.4) 0%,transparent 100%),
    radial-gradient(1px 1px at 88% 50%,rgba(255,255,255,0.3) 0%,transparent 100%);}
.bg-grid{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0.025;
  background-image:linear-gradient(var(--accent) 1px,transparent 1px),linear-gradient(90deg,var(--accent) 1px,transparent 1px);
  background-size:60px 60px;}

.ticker-bar{position:relative;z-index:100;height:34px;overflow:hidden;background:linear-gradient(90deg,#000d1a,#001025,#000d1a);border-bottom:1px solid var(--border);display:flex;align-items:center;}
.ticker-bar::before,.ticker-bar::after{content:'';position:absolute;top:0;width:80px;height:100%;z-index:2;}
.ticker-bar::before{left:0;background:linear-gradient(90deg,#000d1a,transparent);}
.ticker-bar::after{right:0;background:linear-gradient(-90deg,#000d1a,transparent);}
.ticker-inner{display:inline-block;white-space:nowrap;animation:ticker 38s linear infinite;}
.ticker-inner:hover{animation-play-state:paused;}
.ticker-item{display:inline-block;padding:0 40px;font-family:'Share Tech Mono',monospace;font-size:11px;color:var(--accent);letter-spacing:0.5px;}
.ticker-item b{color:var(--gold);margin-right:6px;}

.nav{position:sticky;top:0;z-index:99;background:rgba(3,5,8,0.92);backdrop-filter:blur(22px);border-bottom:1px solid var(--border);height:62px;padding:0 40px;display:flex;align-items:center;justify-content:space-between;}
.nav-logo{display:flex;align-items:center;gap:10px;cursor:pointer;}
.logo-mark{width:34px;height:34px;background:linear-gradient(135deg,var(--accent),var(--purple));clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);display:flex;align-items:center;justify-content:center;animation:glowPulse 3s ease-in-out infinite;overflow:hidden;}
.logo-mark img{width:100%;height:100%;object-fit:cover;}
.logo-text{font-family:'Orbitron',sans-serif;font-size:17px;font-weight:900;letter-spacing:2px;color:var(--text);}
.logo-text em{color:var(--accent);font-style:normal;}
.nav-links{display:flex;gap:2px;align-items:center;}
.nav-link{padding:8px 14px;font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--text2);cursor:pointer;border-radius:6px;border:1px solid transparent;background:none;transition:all 0.2s ease;}
.nav-link:hover,.nav-link.active{color:var(--accent);background:rgba(0,229,255,0.06);border-color:var(--border2);}
.nav-actions{display:flex;gap:8px;align-items:center;}
.cart-wrap{position:relative;}
.cart-dot{position:absolute;top:-5px;right:-5px;background:var(--red);color:#fff;border-radius:50%;width:17px;height:17px;font-size:9px;font-weight:900;display:flex;align-items:center;justify-content:center;}

.btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:1px;text-transform:uppercase;cursor:pointer;border-radius:7px;padding:9px 20px;border:none;transition:all 0.22s ease;position:relative;overflow:hidden;}
.btn-primary{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#000;box-shadow:0 0 14px rgba(0,229,255,0.3);}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 0 28px rgba(0,229,255,0.5);}
.btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--border2);}
.btn-ghost:hover{color:var(--text);border-color:var(--accent);background:rgba(0,229,255,0.05);}
.btn-green{background:linear-gradient(135deg,var(--green),#00cc66);color:#000;}
.btn-green:hover{box-shadow:0 0 22px rgba(0,255,153,0.5);transform:translateY(-1px);}
.btn-red{background:linear-gradient(135deg,var(--red),#cc0033);color:#fff;}
.btn-purple{background:linear-gradient(135deg,var(--purple),#7c3aed);color:#fff;}
.btn-sm{padding:6px 14px;font-size:12px;}
.btn-xs{padding:4px 10px;font-size:11px;}
.btn-lg{padding:14px 32px;font-size:16px;border-radius:8px;}
.btn-full{width:100%;text-align:center;}

.section{padding:72px 40px;max-width:1320px;margin:0 auto;}
.section-head{text-align:center;margin-bottom:52px;}
.section-tag{font-family:'Share Tech Mono',monospace;font-size:11px;color:var(--accent);letter-spacing:3px;text-transform:uppercase;margin-bottom:10px;}
.section-title{font-family:'Orbitron',sans-serif;font-size:clamp(26px,4vw,40px);font-weight:700;color:var(--text);}
.section-title em{color:var(--accent);font-style:normal;}
.section-sub{color:var(--text2);font-size:15px;margin-top:10px;}

.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;transition:all 0.28s ease;position:relative;overflow:hidden;}
.card-bar{position:absolute;top:0;left:0;right:0;height:2px;}
.card:hover{border-color:var(--border2);box-shadow:0 8px 40px rgba(0,0,0,0.5);}

.rank-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:28px 22px;display:flex;flex-direction:column;gap:14px;cursor:pointer;transition:all 0.3s ease;position:relative;overflow:hidden;}
.rank-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--rc,var(--accent));box-shadow:0 0 14px var(--rc,var(--accent));}
.rank-card:hover{transform:translateY(-7px);border-color:var(--rc,var(--accent));box-shadow:0 12px 50px rgba(0,0,0,0.5);}
.rank-card.featured{border-color:var(--gold);}
.rank-ribbon{position:absolute;top:14px;right:-22px;background:var(--gold);color:#000;font-size:9px;font-weight:900;padding:3px 32px;transform:rotate(45deg);letter-spacing:1px;}
.rank-icon{width:62px;height:62px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:28px;background:var(--surface2);border:1px solid var(--border);}
.rank-name{font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;color:var(--rc,var(--text));}
.rank-desc{font-size:13px;color:var(--text3);line-height:1.55;}
.rank-perks{display:flex;flex-direction:column;gap:5px;flex:1;}
.rank-perk{font-size:12px;color:var(--text2);display:flex;align-items:center;gap:6px;}
.rank-perk::before{content:'◆';font-size:7px;color:var(--rc,var(--accent));flex-shrink:0;}
.rank-price-row{display:flex;align-items:baseline;gap:10px;}
.rank-price{font-family:'Orbitron',sans-serif;font-size:22px;font-weight:700;color:var(--text);}
.rank-orig{font-size:13px;color:var(--text3);text-decoration:line-through;}
.rank-save{font-size:11px;font-weight:700;background:rgba(0,255,153,0.15);color:var(--green);border:1px solid rgba(0,255,153,0.25);padding:2px 8px;border-radius:4px;margin-left:auto;}
.rank-btn{width:100%;padding:10px;border-radius:8px;border:1px solid var(--rc,var(--accent));background:transparent;color:var(--rc,var(--accent));font-family:'Rajdhani',sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;cursor:pointer;transition:all 0.22s ease;text-transform:uppercase;}
.rank-btn:hover{background:var(--rc,var(--accent));color:#000;}

.item-card{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:20px;display:flex;flex-direction:column;gap:10px;transition:all 0.22s;}
.item-card:hover{border-color:var(--accent);transform:translateY(-4px);box-shadow:0 8px 30px rgba(0,0,0,0.4);}

.cart-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:200;opacity:0;pointer-events:none;transition:opacity 0.3s;}
.cart-backdrop.open{opacity:1;pointer-events:all;}
.cart-panel{position:fixed;right:0;top:0;bottom:0;width:min(420px,100vw);z-index:201;background:var(--bg2);border-left:1px solid var(--border);transform:translateX(100%);transition:transform 0.32s cubic-bezier(0.4,0,0.2,1);display:flex;flex-direction:column;}
.cart-panel.open{transform:translateX(0);}
.cart-hd{padding:22px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;}
.cart-title{font-family:'Orbitron',sans-serif;font-size:15px;font-weight:700;}
.cart-x{background:none;border:none;color:var(--text2);font-size:22px;cursor:pointer;line-height:1;transition:color .2s;}
.cart-x:hover{color:var(--red);}
.cart-body{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:10px;}
.cart-item{display:flex;gap:10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;align-items:center;}
.cart-ft{padding:18px 24px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:14px;}
.coupon-row{display:flex;gap:8px;}
.coupon-in{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:8px 12px;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:13px;outline:none;transition:border-color .2s;}
.coupon-in:focus{border-color:var(--accent);}
.coupon-in::placeholder{color:var(--text3);}

.toast-stack{position:fixed;bottom:28px;right:28px;z-index:9999;display:flex;flex-direction:column;gap:8px;}
.toast{background:var(--surface2);border-radius:10px;padding:13px 18px;color:var(--text);font-size:13px;font-weight:600;max-width:300px;box-shadow:0 8px 30px rgba(0,0,0,0.6);animation:fadeUp 0.3s ease;border-left:3px solid var(--accent);}
.toast.success{border-left-color:var(--green);}
.toast.error{border-left-color:var(--red);}

.form-group{margin-bottom:18px;}
.form-label{display:block;font-size:12px;font-weight:700;color:var(--text2);margin-bottom:7px;letter-spacing:.5px;text-transform:uppercase;}
.form-input{width:100%;background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:11px 14px;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:14px;outline:none;transition:all .2s;}
.form-input:focus{border-color:var(--accent);background:var(--surface2);box-shadow:0 0 0 3px rgba(0,229,255,0.08);}
.form-input::placeholder{color:var(--text3);}

.badge{display:inline-block;padding:3px 9px;border-radius:4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;}
.badge-pending{background:rgba(255,136,0,.18);color:var(--orange);border:1px solid rgba(255,136,0,.3);}
.badge-completed{background:rgba(0,255,153,.12);color:var(--green);border:1px solid rgba(0,255,153,.25);}
.badge-cancelled{background:rgba(255,34,85,.15);color:var(--red);border:1px solid rgba(255,34,85,.3);}
.badge-admin{background:rgba(168,85,247,.18);color:var(--purple);border:1px solid rgba(168,85,247,.3);}
.badge-user{background:rgba(0,229,255,.1);color:var(--accent);border:1px solid rgba(0,229,255,.2);}

.alert{padding:12px 16px;border-radius:8px;font-size:13px;margin-bottom:14px;}
.alert-success{background:rgba(0,255,153,.08);border:1px solid rgba(0,255,153,.25);color:var(--green);}
.alert-error{background:rgba(255,34,85,.08);border:1px solid rgba(255,34,85,.25);color:var(--red);}
.alert-info{background:rgba(0,229,255,.08);border:1px solid rgba(0,229,255,.25);color:var(--accent);}

.tbl-wrap{background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;}
.tbl{width:100%;border-collapse:collapse;}
.tbl th{text-align:left;padding:11px 16px;font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid var(--border);background:var(--surface);font-family:'Share Tech Mono',monospace;}
.tbl td{padding:13px 16px;font-size:13px;border-bottom:1px solid rgba(26,45,72,0.5);vertical-align:middle;}
.tbl tr:last-child td{border-bottom:none;}
.tbl tr:hover td{background:rgba(0,229,255,.02);}

.admin-layout{display:flex;min-height:calc(100vh - 96px);}
.admin-sidebar{width:230px;flex-shrink:0;background:var(--surface);border-right:1px solid var(--border);padding:24px 0;}
.admin-nav{display:flex;align-items:center;gap:10px;padding:12px 22px;color:var(--text2);cursor:pointer;font-size:13px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;border-left:3px solid transparent;transition:all .2s;}
.admin-nav:hover,.admin-nav.active{color:var(--accent);background:rgba(0,229,255,.05);border-left-color:var(--accent);}
.admin-content{flex:1;padding:36px 40px;overflow-y:auto;}
.admin-title{font-family:'Orbitron',sans-serif;font-size:20px;font-weight:700;margin-bottom:28px;}

.divider{border:none;border-top:1px solid var(--border);margin:24px 0;}
.mono{font-family:'Share Tech Mono',monospace;}
.text-accent{color:var(--accent);}
.text-green{color:var(--green);}
.text-red{color:var(--red);}
.text-dim{color:var(--text3);}
.fade-up{animation:fadeUp .5s ease both;}
.page-wrap{animation:fadeUp .35s ease both;}
.profile-avatar{width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--purple));display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#000;}

@media(max-width:768px){
  .nav{padding:0 14px;}
  .nav-links{display:none!important;}
  .mob-btn{display:flex!important;}
  .section{padding:40px 16px;}
  .admin-layout{flex-direction:column;}
  .admin-sidebar{width:100%;display:flex;overflow-x:auto;padding:0;border-right:none;border-bottom:1px solid var(--border);}
  .admin-nav{flex-direction:column;padding:10px 14px;font-size:10px;border-left:none;border-bottom:3px solid transparent;white-space:nowrap;flex-shrink:0;}
  .admin-nav.active,.admin-nav:hover{border-left-color:transparent;border-bottom-color:var(--accent);}
  .admin-content{padding:20px 14px;}
}
@media(min-width:769px){.mob-btn{display:none!important;}}
`;

const RANKS = [
  {id:1,name:"VIP",price:4.99,orig:9.99,color:"#4ade80",emoji:"⚡",featured:false,desc:"Start your journey with the green champion tag.",perks:["[VIP] Prefix","3 Homes","Spawn Fly","VIP Kit","Color Chat"]},
  {id:2,name:"MVP",price:9.99,orig:19.99,color:"#38bdf8",emoji:"💎",featured:false,desc:"Blue prestige and powerful gameplay boosts.",perks:["[MVP] Prefix","8 Homes","Fly","MVP Kit","Particles","Nick Command"]},
  {id:3,name:"LEGEND",price:19.99,orig:34.99,color:"#f59e0b",emoji:"🔥",featured:true,desc:"Golden status with elite cosmetics and perks.",perks:["[LEGEND] Prefix","15 Homes","Fly+Speed","Elite Kit","Pet System","Shop 10% Off","Custom Join"]},
  {id:4,name:"TITAN",price:34.99,orig:59.99,color:"#e879f9",emoji:"👑",featured:false,desc:"Absolute dominance. The pinnacle of the server.",perks:["[TITAN] Prefix","Unlimited Homes","All Modes","God Kit","All Cosmetics","Staff Chat","Priority Support","Monthly Key"]},
];
const CRATE_KEYS = [
  {id:5,name:"Common Key",price:1.99,emoji:"🗝️",color:"#a3a3a3",desc:"Basic rewards, decent loot.",badge:null},
  {id:6,name:"Rare Key",price:3.99,emoji:"💫",color:"#38bdf8",desc:"Uncommon items and small bonuses.",badge:"NEW"},
  {id:7,name:"Epic Key",price:6.99,emoji:"🔮",color:"#a78bfa",desc:"Epic gear and exclusive cosmetics.",badge:"HOT"},
  {id:8,name:"Legendary Key",price:12.99,emoji:"⚜️",color:"#f59e0b",desc:"The rarest drops on the server.",badge:"RARE"},
];
const CLAIM_BLOCKS = [
  {id:9,name:"1,000 Blocks",price:1.99,emoji:"🧱",color:"#78716c",desc:"1,000 claim blocks added to your account."},
  {id:10,name:"5,000 Blocks",price:7.99,emoji:"🏗️",color:"#a16207",desc:"5,000 blocks — great value pack.",badge:"SAVE 20%"},
  {id:11,name:"15,000 Blocks",price:19.99,emoji:"🏰",color:"#92400e",desc:"15,000 blocks — maximum territory.",badge:"BEST DEAL"},
];
const CUSTOM_ITEMS = [
  {id:12,name:"God Sword",price:7.99,emoji:"⚔️",color:"#e879f9",desc:"Sharpness X custom enchanted sword."},
  {id:13,name:"Enchanted Totem",price:4.99,emoji:"🪄",color:"#4ade80",desc:"Custom totem with extra effects."},
  {id:14,name:"Dragon Egg",price:14.99,emoji:"🥚",color:"#a78bfa",desc:"Rarest decorative item in the game."},
];
const MOCK_ORDERS = [
  {id:"ORD-3849",items:[{name:"LEGEND Rank",price:19.99}],total:19.99,status:"Completed",date:"2025-04-01"},
  {id:"ORD-3721",items:[{name:"Epic Key",price:6.99},{name:"Epic Key",price:6.99}],total:13.98,status:"Completed",date:"2025-04-05"},
  {id:"ORD-3905",items:[{name:"5,000 Claim Blocks",price:7.99}],total:7.99,status:"Pending",date:"2025-04-10"},
];
const COUPONS={BEDROCK20:20,WELCOME10:10,VIP50:50,TITAN15:15};
const TICKERS=["🎉 SALE — Use BEDROCK20 for 20% OFF!","👑 TITAN rank is now LIVE — limited slots!","🔥 Crate Events every Friday 8PM","⚡ Server updated to 1.21.4 — lag-free!","💎 Join Discord for exclusive giveaways","🏆 Season 4 launches May 1st — stay tuned!"];
const LOGO="/mnt/user-data/uploads/1000106193.jpg";

function ParticlesBg(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current;if(!c)return;
    const ctx=c.getContext("2d");
    let W=c.width=window.innerWidth,H=c.height=window.innerHeight;
    const pts=Array.from({length:65},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.4,a:Math.random()*.35+.1}));
    const onR=()=>{W=c.width=window.innerWidth;H=c.height=window.innerHeight;};
    window.addEventListener("resize",onR);
    let raf;
    const draw=()=>{
      ctx.clearRect(0,0,W,H);
      pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(0,229,255,${p.a})`;ctx.fill();});
      pts.forEach((a,i)=>pts.slice(i+1).forEach(b=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(0,229,255,${.055*(1