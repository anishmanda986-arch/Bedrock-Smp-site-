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
      pts.forEach((a,i)=>pts.slice(i+1).forEach(b=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(0,229,255,${.055*(1-d/110)})`;ctx.lineWidth=.4;ctx.stroke();}}));
      raf=requestAnimationFrame(draw);
    };
    draw();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",onR);};
  },[]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none"}}/>;
}

function Toasts({list}){
  return <div className="toast-stack">{list.map(t=><div key={t.id} className={`toast ${t.type}`}>{t.type==="success"?"✅ ":t.type==="error"?"❌ ":"ℹ️ "}{t.msg}</div>)}</div>;
}

function CartSidebar({open,onClose,cart,removeItem,toast,setPage}){
  const [code,setCode]=useState("");const [disc,setDisc]=useState(0);const [lbl,setLbl]=useState("");
  const sub=cart.reduce((s,i)=>s+i.price,0);const total=sub*(1-disc/100);
  const apply=()=>{const c=code.trim().toUpperCase();if(COUPONS[c]){setDisc(COUPONS[c]);setLbl(c);toast(`${COUPONS[c]}% off applied! 🎉`,"success");}else toast("Invalid coupon.","error");};
  return(<>
    <div className={`cart-backdrop${open?" open":""}`} onClick={onClose}/>
    <div className={`cart-panel${open?" open":""}`}>
      <div className="cart-hd">
        <span className="cart-title">🛒 Cart <span style={{color:"var(--text3)",fontSize:13}}>({cart.length})</span></span>
        <button className="cart-x" onClick={onClose}>✕</button>
      </div>
      <div className="cart-body">
        {cart.length===0
          ?<div style={{textAlign:"center",padding:"60px 20px",color:"var(--text3)",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
            <span style={{fontSize:52}}>🛒</span><p>Your cart is empty</p>
            <button className="btn btn-ghost btn-sm" onClick={()=>{onClose();setPage("store");}}>Browse Store</button>
          </div>
          :cart.map(item=>(
            <div key={item.id} className="cart-item">
              <span style={{fontSize:24,flexShrink:0}}>{item.emoji||"📦"}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:14,color:"var(--text)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</div>
                <div style={{fontSize:13,color:"var(--green)",fontFamily:"'Orbitron',sans-serif"}}>${item.price.toFixed(2)}</div>
              </div>
              <button style={{background:"none",border:"none",color:"var(--text3)",cursor:"pointer",fontSize:16,transition:"color .2s",flexShrink:0}} onMouseEnter={e=>e.target.style.color="var(--red)"} onMouseLeave={e=>e.target.style.color="var(--text3)"} onClick={()=>removeItem(item.id)}>✕</button>
            </div>
          ))
        }
      </div>
      {cart.length>0&&(
        <div className="cart-ft">
          <div className="coupon-row">
            <input className="coupon-in" placeholder="Coupon code..." value={code} onChange={e=>setCode(e.target.value)} onKeyDown={e=>e.key==="Enter"&&apply()}/>
            <button className="btn btn-ghost btn-sm" onClick={apply}>Apply</button>
          </div>
          {lbl&&<div style={{fontSize:12,color:"var(--green)"}}>✅ {lbl} — {disc}% off</div>}
          <div className="divider" style={{margin:"4px 0"}}/>
          {disc>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"var(--text2)"}}><span>Discount ({disc}%)</span><span style={{color:"var(--green)"}}>-${(sub*disc/100).toFixed(2)}</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{color:"var(--text2)",fontSize:14}}>Total</span>
            <span style={{fontFamily:"'Orbitron',sans-serif",fontSize:24,fontWeight:700,color:"var(--accent)"}}>${total.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-full" onClick={()=>{onClose();setPage("payment");}}>💳 Checkout</button>
        </div>
      )}
    </div>
  </>);
}

function Ticker(){
  const all=[...TICKERS,...TICKERS];
  return(
    <div className="ticker-bar">
      <div className="ticker-inner">{all.map((a,i)=><span key={i} className="ticker-item"><b>◆</b>{a}</span>)}</div>
    </div>
  );
}

function Nav({page,setPage,cartCount,openCart,user,setUser,toast}){
  const [mob,setMob]=useState(false);
  const links=[["home","Home"],["store","Store"],["orders","Orders"],["about","About"],["support","Support"],...(user?.admin?[["admin","Admin"]]:[])] ;
  return(
    <nav className="nav">
      <div className="nav-logo" onClick={()=>setPage("home")}>
        <div className="logo-mark"><img src={LOGO} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
        <span className="logo-text">Bedrock<em>SMP</em></span>
      </div>
      <div className="nav-links">{links.map(([k,v])=><button key={k} className={`nav-link${page===k?" active":""}`} onClick={()=>setPage(k)}>{v}</button>)}</div>
      <div className="nav-actions">
        <div className="cart-wrap">
          <button className="btn btn-ghost btn-sm" onClick={openCart}>🛒 Cart</button>
          {cartCount>0&&<div className="cart-dot">{cartCount}</div>}
        </div>
        {user?<>
          <button className="btn btn-ghost btn-sm" onClick={()=>setPage("profile")}>👤 {user.name}</button>
          <button className="btn btn-ghost btn-sm" onClick={()=>{setUser(null);toast("Logged out.","info");}}>Logout</button>
        </>:<>
          <button className="btn btn-ghost btn-sm" onClick={()=>setPage("auth")}>Login</button>
          <button className="btn btn-primary btn-sm" onClick={()=>setPage("auth")}>Sign Up</button>
        </>}
        <button className="btn btn-ghost btn-sm mob-btn" style={{display:"none"}} onClick={()=>setMob(m=>!m)}>☰</button>
      </div>
      {mob&&(
        <div style={{position:"fixed",top:96,left:0,right:0,background:"var(--bg2)",borderBottom:"1px solid var(--border)",zIndex:200,padding:"8px 0"}}>
          {links.map(([k,v])=><button key={k} className={`nav-link${page===k?" active":""}`} style={{display:"block",width:"100%",padding:"12px 24px",textAlign:"left"}} onClick={()=>{setPage(k);setMob(false);}}>{v}</button>)}
        </div>
      )}
    </nav>
  );
}

function Footer({setPage}){
  return(
    <footer style={{background:"var(--surface)",borderTop:"1px solid var(--border)",padding:"44px 40px",marginTop:80,textAlign:"center"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:14}}>
        <div className="logo-mark" style={{width:28,height:28,animation:"none"}}><img src={LOGO} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
        <span className="logo-text" style={{fontSize:20}}>Bedrock<em style={{color:"var(--accent)",fontStyle:"normal"}}>SMP</em></span>
      </div>
      <p style={{color:"var(--text3)",fontSize:13,marginBottom:18}}>The ultimate Bedrock Minecraft survival experience.</p>
      <div style={{display:"flex",gap:24,justifyContent:"center",flexWrap:"wrap",marginBottom:24}}>
        {[["home","Home"],["store","Store"],["about","About"],["support","Support"]].map(([k,v])=>(
          <span key={k} style={{fontSize:13,color:"var(--text2)",cursor:"pointer",transition:"color .2s"}} onMouseEnter={e=>e.target.style.color="var(--accent)"} onMouseLeave={e=>e.target.style.color="var(--text2)"} onClick={()=>setPage(k)}>{v}</span>
        ))}
      </div>
      <p style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)"}}>© 2025 Bedrock SMP · play.bedrocksmp.net · Not affiliated with Mojang/Microsoft</p>
    </footer>
  );
}

// ── PAGE: HOME ────────────────────────────────────────────────────────────────
function PageHome({setPage,addToCart}){
  const ptRef=useRef(null);
  useEffect(()=>{
    const c=ptRef.current;if(!c)return;c.innerHTML="";
    for(let i=0;i<20;i++){const p=document.createElement("div");p.style.cssText=`position:absolute;border-radius:50%;pointer-events:none;left:${Math.random()*100}%;width:${1+Math.random()*2}px;height:${1+Math.random()*2}px;background:${["var(--accent)","var(--green)","var(--purple)","#fff"][Math.floor(Math.random()*4)]};animation:particleRise ${8+Math.random()*12}s linear infinite;animation-delay:${Math.random()*10}s;opacity:0;`;c.appendChild(p);}
  },[]);
  return(
    <div className="page-wrap">
      {/* HERO */}
      <div style={{minHeight:"88vh",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",padding:"80px 40px 60px"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at center top,rgba(0,229,255,0.07) 0%,transparent 60%)",pointerEvents:"none"}}/>
        <div ref={ptRef} style={{position:"absolute",inset:0,overflow:"hidden"}}/>
        <div style={{textAlign:"center",maxWidth:780,position:"relative",zIndex:1}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",background:"rgba(0,229,255,0.08)",border:"1px solid rgba(0,229,255,0.25)",borderRadius:20,fontSize:11,color:"var(--accent)",letterSpacing:2,textTransform:"uppercase",marginBottom:26,fontFamily:"'Share Tech Mono',monospace",animation:"fadeUp .7s ease both"}}>
            <span style={{width:6,height:6,background:"var(--green)",borderRadius:"50%",animation:"blink 1.5s infinite"}}></span>
            Season 4 — Now Live
          </div>
          <h1 style={{fontFamily:"'Orbitron',sans-serif",fontSize:"clamp(40px,8vw,78px)",fontWeight:900,lineHeight:1.08,marginBottom:18,animation:"fadeUp .7s .08s ease both"}}>
            <span style={{display:"block",color:"var(--text)"}}>The Ultimate</span>
            <span style={{display:"block",background:"linear-gradient(135deg,var(--accent),var(--purple))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Bedrock Experience</span>
          </h1>
          <p style={{fontSize:17,color:"var(--text2)",lineHeight:1.65,marginBottom:38,animation:"fadeUp .7s .16s ease both"}}>Join thousands of players in the most immersive Bedrock SMP.<br/>Survival, Ranks, Crates, Events and more await you.</p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",animation:"fadeUp .7s .24s ease both"}}>
            <button className="btn btn-primary btn-lg" onClick={()=>setPage("store")}>🛒 Visit Store</button>
            <button className="btn btn-ghost btn-lg" onClick={()=>setPage("about")}>Learn More</button>
          </div>
          <div style={{marginTop:36,fontFamily:"'Share Tech Mono',monospace",fontSize:13,color:"var(--text3)",animation:"fadeUp .7s .32s ease both"}}>
            IP: <span style={{color:"var(--accent)",letterSpacing:2}}>play.bedrocksmp.net</span>&nbsp;|&nbsp; Bedrock: <span style={{color:"var(--purple)",letterSpacing:2}}>bedrock.bedrocksmp.net:19132</span>
          </div>
        </div>
      </div>
      {/* STATS */}
      <div style={{background:"var(--surface)",borderTop:"1px solid var(--border)",borderBottom:"1px solid var(--border)",padding:"18px 40px",display:"flex",justifyContent:"center",flexWrap:"wrap",gap:0}}>
        {[["47","Online Now"],["4,200+","Total Players"],["99.9%","Uptime"],["24/7","Support"]].map(([v,l],i)=>(
          <div key={i} style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"4px 36px",borderRight:i<3?"1px solid var(--border)":"none"}}>
            <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:26,fontWeight:700,color:"var(--accent)",animation:`numCount .5s ${i*.1}s ease both`}}>{v}</div>
            <div style={{fontSize:11,color:"var(--text3)",textTransform:"uppercase",letterSpacing:1,marginTop:2}}>{l}</div>
          </div>
        ))}
      </div>
      {/* SERVER STATUS */}
      <div className="section" style={{paddingBottom:0}}>
        <div className="section-head"><div className="section-tag">Connection</div><h2 className="section-title">Server <em>Status</em></h2></div>
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div className="card" style={{padding:24}}>
            <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:14,marginBottom:20}}>
              <div>
                <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:17,fontWeight:700,marginBottom:8}}>BedrockSMP Network</div>
                <div style={{display:"flex",alignItems:"center",fontSize:14}}>
                  <span style={{width:9,height:9,borderRadius:"50%",background:"var(--green)",boxShadow:"0 0 8px var(--green)",display:"inline-block",marginRight:8,animation:"blink 2s infinite"}}/>
                  <span style={{color:"var(--green)"}}>Online</span>
                  <span style={{color:"var(--text2)",marginLeft:6}}>— 47 / 200 players</span>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:10,color:"var(--text3)",letterSpacing:1,marginBottom:4}}>VERSION</div>
                <div className="mono text-green" style={{fontSize:14}}>1.21.4</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {[["JAVA IP","play.bedrocksmp.net","var(--accent)"],["BEDROCK IP","bedrock.bedrocksmp.net:19132","var(--purple)"]].map(([lbl,ip,col])=>(
                <div key={lbl} style={{background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:8,padding:14}}>
                  <div style={{fontSize:10,color:"var(--text3)",letterSpacing:1,marginBottom:5}}>{lbl}</div>
                  <div className="mono" style={{color:col,fontSize:13}}>{ip}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* FEATURED RANKS */}
      <div className="section">
        <div className="section-head"><div className="section-tag">Featured</div><h2 className="section-title">Top <em>Ranks</em></h2><p className="section-sub">Support the server and unlock exclusive perks</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20}}>
          {RANKS.map((r,i)=>(
            <div key={r.id} className={`rank-card fade-up${r.featured?" featured":""}`} style={{"--rc":r.color,animationDelay:`${i*.08}s`}}>
              {r.featured&&<div className="rank-ribbon">BEST VALUE</div>}
              <div className="rank-icon"><span style={{fontSize:28}}>{r.emoji}</span></div>
              <div><div className="rank-name">{r.name}</div><div className="rank-desc">{r.desc}</div></div>
              <ul className="rank-perks">{r.perks.slice(0,4).map(p=><li key={p} className="rank-perk">{p}</li>)}{r.perks.length>4&&<li className="rank-perk text-dim">+{r.perks.length-4} more…</li>}</ul>
              <div className="rank-price-row"><span className="rank-price">${r.price}</span><span className="rank-orig">${r.orig}</span><span className="rank-save">SAVE {Math.round((1-r.price/r.orig)*100)}%</span></div>
              <button className="rank-btn" onClick={()=>addToCart(r)}>Add to Cart</button>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:32}}><button className="btn btn-ghost" onClick={()=>setPage("store")}>View All Products →</button></div>
      </div>
      {/* HOW IT WORKS */}
      <div className="section" style={{paddingTop:0}}>
        <div className="section-head"><div className="section-tag">Process</div><h2 className="section-title">How It <em>Works</em></h2></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:20}}>
          {[["🛒","1. Browse","Pick your rank, key, or item from our store."],["💳","2. Purchase","Pay via QR code and upload your screenshot."],["🎮","3. Enjoy","Receive your perks in-game within minutes!"]].map(([icon,title,desc])=>(
            <div key={title} className="card" style={{padding:28,textAlign:"center"}}>
              <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
              <div style={{fontSize:44,marginBottom:16}}>{icon}</div>
              <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:14,fontWeight:700,color:"var(--accent)",marginBottom:8}}>{title}</div>
              <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.6}}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PAGE: STORE ───────────────────────────────────────────────────────────────
function PageStore({addToCart}){
  const [tab,setTab]=useState("ranks");
  const TABS=[["ranks","⚔️ Ranks"],["keys","🗝️ Crate Keys"],["claims","🏗️ Claim Blocks"],["items","📦 Custom Items"]];
  const ItemCard=({item,onAdd})=>(
    <div className="item-card fade-up">
      {item.badge&&<span className="badge" style={{background:"rgba(0,229,255,0.12)",color:"var(--accent)",border:"1px solid rgba(0,229,255,0.25)"}}>{item.badge}</span>}
      <span style={{fontSize:34}}>{item.emoji}</span>
      <div style={{fontWeight:700,fontSize:15,color:item.color||"var(--text)"}}>{item.name}</div>
      <div style={{fontSize:12,color:"var(--text3)",lineHeight:1.45,flex:1}}>{item.desc}</div>
      <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:19,fontWeight:700,color:"var(--green)"}}>${item.price}</div>
      <button className="btn btn-ghost btn-sm btn-full" onClick={()=>onAdd(item)}>Add to Cart</button>
    </div>
  );
  return(
    <div className="page-wrap">
      <div className="section">
        <div className="section-head"><div className="section-tag">Shop</div><h2 className="section-title">BedrockSMP <em>Store</em></h2><p className="section-sub">All purchases support the server. Thank you! 💙</p></div>
        <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:40,flexWrap:"wrap"}}>
          {TABS.map(([k,v])=>(
            <button key={k} onClick={()=>setTab(k)} style={{padding:"10px 22px",borderRadius:6,border:`1px solid ${tab===k?"var(--accent)":"var(--border2)"}`,background:tab===k?"rgba(0,229,255,0.08)":"var(--surface)",color:tab===k?"var(--accent)":"var(--text2)",cursor:"pointer",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:13,letterSpacing:1,textTransform:"uppercase",transition:"all .2s"}}>{v}</button>
          ))}
        </div>
        {tab==="ranks"&&(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:22}}>
            {RANKS.map((r,i)=>(
              <div key={r.id} className={`rank-card fade-up${r.featured?" featured":""}`} style={{"--rc":r.color,animationDelay:`${i*.07}s`}}>
                {r.featured&&<div className="rank-ribbon">BEST VALUE</div>}
                <div className="rank-icon"><span style={{fontSize:28}}>{r.emoji}</span></div>
                <div><div className="rank-name">{r.name}</div><div className="rank-desc">{r.desc}</div></div>
                <ul className="rank-perks">{r.perks.map(p=><li key={p} className="rank-perk">{p}</li>)}</ul>
                <div className="rank-price-row"><span className="rank-price">${r.price}</span><span className="rank-orig">${r.orig}</span><span className="rank-save">-{Math.round((1-r.price/r.orig)*100)}%</span></div>
                <button className="rank-btn" onClick={()=>addToCart(r)}>🛒 Add to Cart</button>
              </div>
            ))}
          </div>
        )}
        {tab==="keys"&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:16}}>{CRATE_KEYS.map(k=><ItemCard key={k.id} item={k} onAdd={addToCart}/>)}</div>}
        {tab==="claims"&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:16}}>{CLAIM_BLOCKS.map(b=><ItemCard key={b.id} item={b} onAdd={addToCart}/>)}</div>}
        {tab==="items"&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:16}}>{CUSTOM_ITEMS.map(it=><ItemCard key={it.id} item={it} onAdd={addToCart}/>)}</div>}
      </div>
    </div>
  );
}

// ── PAGE: AUTH ────────────────────────────────────────────────────────────────
function PageAuth({setUser,toast,setPage}){
  const [mode,setMode]=useState("login");
  const [f,setF]=useState({discord:"",minecraft:"",password:"",confirm:""});
  const [err,setErr]=useState("");
  const submit=()=>{
    if(!f.minecraft||!f.password){setErr("All fields required.");return;}
    if(mode==="signup"&&f.password!==f.confirm){setErr("Passwords don't match.");return;}
    setErr("");
    setUser({name:f.minecraft,discord:f.discord,admin:f.minecraft.toLowerCase()==="admin"});
    toast(`Welcome, ${f.minecraft}! 👋`,"success");setPage("home");
  };
  return(
    <div className="page-wrap" style={{display:"flex",justifyContent:"center",padding:"80px 20px"}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div className="card" style={{overflow:"hidden"}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,var(--accent),var(--purple))"}}/>
          <div style={{display:"flex",borderBottom:"1px solid var(--border)"}}>
            {[["login","Login"],["signup","Sign Up"]].map(([k,v])=>(
              <button key={k} onClick={()=>{setMode(k);setErr("");}} style={{flex:1,padding:16,textAlign:"center",cursor:"pointer",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:14,color:mode===k?"var(--accent)":"var(--text2)",borderBottom:`2px solid ${mode===k?"var(--accent)":"transparent"}`,background:"transparent",border:"none",borderRadius:0,letterSpacing:1,textTransform:"uppercase",transition:"all .2s",borderBottom:`2px solid ${mode===k?"var(--accent)":"transparent"}`}}>{v}</button>
            ))}
          </div>
          <div style={{padding:28}}>
            <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:20,fontWeight:700,marginBottom:22}}>{mode==="login"?"Welcome Back":"Create Account"}</div>
            {err&&<div className="alert alert-error">{err}</div>}
            {mode==="signup"&&<div className="form-group"><label className="form-label">Discord Username</label><input className="form-input" placeholder="user#1234" value={f.discord} onChange={e=>setF(p=>({...p,discord:e.target.value}))}/></div>}
            <div className="form-group"><label className="form-label">Minecraft Username</label><input className="form-input" placeholder=".BedrockPlayer or JavaPlayer" value={f.minecraft} onChange={e=>setF(p=>({...p,minecraft:e.target.value}))}/>
              <div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>Use . prefix for Bedrock Edition</div></div>
            <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))}/></div>
            {mode==="signup"&&<div className="form-group"><label className="form-label">Confirm Password</label><input className="form-input" type="password" placeholder="••••••••" value={f.confirm} onChange={e=>setF(p=>({...p,confirm:e.target.value}))}/></div>}
            <button className="btn btn-primary btn-full" style={{marginTop:4}} onClick={submit}>{mode==="login"?"🔑 Sign In":"🚀 Create Account"}</button>
            <div style={{textAlign:"center",marginTop:16,color:"var(--text3)",fontSize:13}}>
              {mode==="login"?"No account? ":"Have an account? "}
              <span style={{color:"var(--accent)",cursor:"pointer",fontWeight:700}} onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"Sign Up":"Sign In"}</span>
            </div>
          </div>
        </div>
        <div className="card" style={{padding:24,marginTop:16}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--purple),transparent)"}}/>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:13,fontWeight:700,marginBottom:16,color:"var(--text2)"}}>Change Password</div>
          <div className="form-group"><input className="form-input" type="password" placeholder="Current password"/></div>
          <div className="form-group"><input className="form-input" type="password" placeholder="New password"/></div>
          <button className="btn btn-ghost btn-sm btn-full" onClick={()=>toast("Password change request sent!","success")}>Update Password</button>
        </div>
      </div>
    </div>
  );
}

// ── PAGE: ORDERS ──────────────────────────────────────────────────────────────
function PageOrders({user,setPage}){
  if(!user)return(
    <div className="page-wrap" style={{textAlign:"center",padding:"100px 20px"}}>
      <div style={{fontSize:52,marginBottom:16}}>🔒</div>
      <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:18,marginBottom:8}}>Sign In Required</div>
      <p style={{color:"var(--text2)",marginBottom:24}}>Please log in to view your order history.</p>
      <button className="btn btn-primary" onClick={()=>setPage("auth")}>Login</button>
    </div>
  );
  return(
    <div className="page-wrap">
      <div className="section">
        <div className="section-head"><div className="section-tag">History</div><h2 className="section-title">Your <em>Orders</em></h2></div>
        <div style={{display:"flex",flexDirection:"column",gap:16,maxWidth:860,margin:"0 auto"}}>
          {MOCK_ORDERS.map((o,i)=>(
            <div key={o.id} className="card fade-up" style={{padding:22,animationDelay:`${i*.08}s`}}>
              <div className="card-bar" style={{background:`linear-gradient(90deg,transparent,${o.status==="Completed"?"var(--green)":"var(--orange)"},transparent)`}}/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:14}}>
                <div><div className="mono" style={{fontSize:11,color:"var(--text3)",marginBottom:3}}>ORDER ID</div><div className="mono" style={{color:"var(--accent)",fontWeight:700}}>{o.id}</div></div>
                <div style={{display:"flex",gap:12,alignItems:"center"}}>
                  <span className={`badge badge-${o.status.toLowerCase()}`}>{o.status}</span>
                  <span style={{fontSize:12,color:"var(--text3)"}}>{o.date}</span>
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:14}}>
                {o.items.map((item,j)=>(
                  <div key={j} style={{display:"flex",justifyContent:"space-between",fontSize:13}}>
                    <span style={{color:"var(--text2)"}}>{item.name}</span>
                    <span className="text-green mono" style={{fontSize:12}}>${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="divider" style={{margin:"8px 0"}}/>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{color:"var(--text2)",fontSize:13}}>Total</span>
                <span style={{fontFamily:"'Orbitron',sans-serif",fontSize:17,fontWeight:700}}>${o.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PAGE: PAYMENT ─────────────────────────────────────────────────────────────
function PagePayment({cart,toast,setPage}){
  const total=cart.reduce((s,i)=>s+i.price,0);
  const [mc,setMc]=useState("");const [file,setFile]=useState(null);
  return(
    <div className="page-wrap">
      <div className="section" style={{maxWidth:620,margin:"0 auto"}}>
        <div className="section-head"><div className="section-tag">Checkout</div><h2 className="section-title">Complete <em>Payment</em></h2></div>
        <div className="card" style={{padding:28,marginBottom:20}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:14,fontWeight:700,marginBottom:18,color:"var(--text2)"}}>Order Summary</div>
          {cart.map(i=><div key={i.id} style={{display:"flex",justifyContent:"space-between",marginBottom:10,fontSize:14}}><span>{i.emoji||"📦"} {i.name}</span><span className="text-green mono" style={{fontSize:13}}>${i.price.toFixed(2)}</span></div>)}
          <div className="divider"/>
          <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Orbitron',sans-serif",fontSize:20,fontWeight:700}}>
            <span>Total</span><span className="text-accent">${total.toFixed(2)}</span>
          </div>
        </div>
        <div className="card" style={{padding:28,marginBottom:20,textAlign:"center"}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--purple),transparent)"}}/>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:12,color:"var(--purple)",letterSpacing:2,marginBottom:14}}>QR CODE PAYMENT</div>
          <div style={{width:180,height:180,margin:"0 auto 16px",borderRadius:14,background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:64,boxShadow:"0 0 30px rgba(168,85,247,0.3)"}}>📱</div>
          <p style={{fontSize:13,color:"var(--text2)",lineHeight:1.6}}>Scan the QR and send exactly <strong style={{color:"var(--accent)"}}>${total.toFixed(2)}</strong><br/>Then upload your payment screenshot below.</p>
        </div>
        <div className="card" style={{padding:28}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--green),transparent)"}}/>
          <div className="form-group"><label className="form-label">Your Minecraft Username</label><input className="form-input" placeholder=".BedrockPlayer or JavaPlayer" value={mc} onChange={e=>setMc(e.target.value)}/></div>
          <div className="form-group">
            <label className="form-label">Payment Screenshot</label>
            <div style={{border:"2px dashed var(--border2)",borderRadius:8,padding:24,textAlign:"center",cursor:"pointer",transition:"border-color .2s",color:"var(--text3)",fontSize:13}} onMouseEnter={e=>e.currentTarget.style.borderColor="var(--accent)"} onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border2)"}>
              <input type="file" accept="image/*" style={{display:"none"}} id="pss" onChange={e=>setFile(e.target.files[0])}/>
              <label htmlFor="pss" style={{cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
                <span style={{fontSize:32}}>📤</span>
                {file?<span style={{color:"var(--green)"}}>{file.name}</span>:<span>Click to upload screenshot</span>}
              </label>
            </div>
          </div>
          <button className="btn btn-green btn-full" onClick={()=>{if(!mc){toast("Enter your Minecraft username.","error");return;}toast("Payment submitted! We'll verify shortly. ✅","success");setPage("orders");}}>Submit Payment</button>
        </div>
      </div>
    </div>
  );
}

// ── PAGE: PROFILE ─────────────────────────────────────────────────────────────
function PageProfile({user,setPage,toast}){
  if(!user)return(<div style={{textAlign:"center",padding:"100px 20px"}}><button className="btn btn-primary" onClick={()=>setPage("auth")}>Login First</button></div>);
  return(
    <div className="page-wrap">
      <div className="section" style={{maxWidth:700,margin:"0 auto"}}>
        <div className="section-head"><div className="section-tag">Account</div><h2 className="section-title">Your <em>Profile</em></h2></div>
        <div className="card" style={{padding:32,marginBottom:20,display:"flex",gap:24,alignItems:"flex-start",flexWrap:"wrap"}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
          <div className="profile-avatar">{user.name[0].toUpperCase()}</div>
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:20,fontWeight:700,marginBottom:6}}>{user.name}</div>
            {user.discord&&<div style={{fontSize:13,color:"var(--text2)",marginBottom:6}}>Discord: {user.discord}</div>}
            <span className={`badge ${user.admin?"badge-admin":"badge-user"}`}>{user.admin?"Admin":"Player"}</span>
          </div>
        </div>
        <div className="card" style={{padding:28}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--purple),transparent)"}}/>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:14,fontWeight:700,marginBottom:18,color:"var(--text2)"}}>Change Password</div>
          <div className="form-group"><label className="form-label">Current Password</label><input className="form-input" type="password" placeholder="••••••••"/></div>
          <div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" placeholder="••••••••"/></div>
          <div className="form-group"><label className="form-label">Confirm New</label><input className="form-input" type="password" placeholder="••••••••"/></div>
          <button className="btn btn-primary" onClick={()=>toast("Password updated!","success")}>Update Password</button>
        </div>
      </div>
    </div>
  );
}

// ── PAGE: ABOUT ───────────────────────────────────────────────────────────────
function PageAbout(){
  return(
    <div className="page-wrap">
      <div className="section">
        <div className="section-head"><div className="section-tag">Our Story</div><h2 className="section-title">About <em>BedrockSMP</em></h2></div>
        <div className="card" style={{padding:40,maxWidth:800,margin:"0 auto 40px",textAlign:"center"}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
          <div style={{display:"flex",justifyContent:"center",marginBottom:20}}>
            <div style={{width:80,height:80,borderRadius:"50%",overflow:"hidden",border:"3px solid var(--accent)",boxShadow:"0 0 24px rgba(0,229,255,0.3)"}}><img src={LOGO} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>
          </div>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:22,fontWeight:700,color:"var(--accent)",marginBottom:6}}>Bedrock SMP</div>
          <div className="mono" style={{color:"var(--text3)",fontSize:11,letterSpacing:2,marginBottom:20}}>EST. 2022 · COMMUNITY DRIVEN · 24/7</div>
          <p style={{color:"var(--text2)",lineHeight:1.8,marginBottom:14,fontSize:15}}>Bedrock SMP was built from the ground up with one goal: the most immersive, fair, and fun Minecraft Bedrock multiplayer experience. Since 2022, we've grown from a small friend group to a server with 4,000+ registered players.</p>
          <p style={{color:"var(--text3)",lineHeight:1.8,fontSize:14}}>Every purchase you make goes directly back into server infrastructure, events, and development. We believe in fair play — no pay-to-win, just cosmetics and quality-of-life perks.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:20}}>
          {[["🛡️","Fair Play","No pay-to-win mechanics. Cosmetic perks only."],["⚡","24/7 Uptime","Dedicated hardware. We never go offline."],["💬","Active Staff","Friendly moderators available around the clock."],["🎮","Regular Events","Weekly events, tournaments, seasonal specials."],["🔒","Secure Store","Safe payment processing with verification."],["🌍","Global Community","Players from 40+ countries."]].map(([icon,title,desc])=>(
            <div key={title} className="card" style={{padding:26}}>
              <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
              <div style={{fontSize:38,marginBottom:12}}>{icon}</div>
              <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:13,fontWeight:700,color:"var(--accent)",marginBottom:6}}>{title}</div>
              <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.55}}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PAGE: SUPPORT ─────────────────────────────────────────────────────────────
function PageSupport({toast}){
  const [f,setF]=useState({name:"",discord:"",msg:""});
  return(
    <div className="page-wrap">
      <div className="section" style={{maxWidth:640,margin:"0 auto"}}>
        <div className="section-head"><div className="section-tag">Help</div><h2 className="section-title">Support <em>Center</em></h2><p className="section-sub">We typically respond within 24 hours.</p></div>
        <div className="card" style={{padding:32,marginBottom:20}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/>
          <div className="form-group"><label className="form-label">Your Name</label><input className="form-input" placeholder="Steve" value={f.name} onChange={e=>setF(p=>({...p,name:e.target.value}))}/></div>
          <div className="form-group"><label className="form-label">Discord Username</label><input className="form-input" placeholder="user#1234" value={f.discord} onChange={e=>setF(p=>({...p,discord:e.target.value}))}/></div>
          <div className="form-group"><label className="form-label">Message</label><textarea className="form-input" rows={5} style={{resize:"vertical"}} placeholder="Describe your issue in detail…" value={f.msg} onChange={e=>setF(p=>({...p,msg:e.target.value}))}/></div>
          <button className="btn btn-primary btn-full" onClick={()=>{if(!f.name||!f.msg){toast("Please fill all fields.","error");return;}toast("Ticket submitted! We'll reply on Discord.","success");setF({name:"",discord:"",msg:""});}}>📨 Submit Ticket</button>
        </div>
        <div className="card" style={{padding:28,textAlign:"center"}}>
          <div className="card-bar" style={{background:"linear-gradient(90deg,transparent,#5865f2,transparent)"}}/>
          <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:15,marginBottom:10}}>Faster Support?</div>
          <p style={{color:"var(--text2)",marginBottom:20,fontSize:14}}>Join our Discord server for real-time help from staff.</p>
          <button className="btn" style={{background:"linear-gradient(135deg,#5865f2,#7289da)",color:"#fff",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,letterSpacing:1,textTransform:"uppercase"}}>Join Discord Server</button>
        </div>
      </div>
    </div>
  );
}

// ── PAGE: ADMIN ───────────────────────────────────────────────────────────────
function PageAdmin({user,toast,setPage}){
  const [tab,setTab]=useState("dashboard");
  if(!user?.admin)return(
    <div className="page-wrap" style={{textAlign:"center",padding:"100px 20px"}}>
      <div style={{fontSize:52,marginBottom:16}}>🔐</div>
      <div style={{fontFamily:"'Orbitron',sans-serif",fontSize:18,marginBottom:8}}>Access Denied</div>
      <p style={{color:"var(--text2)",marginBottom:24}}>Login with username "admin" to access.</p>
      <button className="btn btn-primary" onClick={()=>setPage("auth")}>Login</button>
    </div>
  );
  const SIDE=[["dashboard","📊","Dashboard"],["products","⚔️","Products"],["coupons","🎟️","Coupons"],["orders","📦","Orders"],["announcements","📢","Announcements"],["server","⚙️","Server"]];
  return(
    <div className="page-wrap">
      <div className="admin-layout">
        <div className="admin-sidebar">
          <div style={{padding:"16px 22px",fontFamily:"'Orbitron',sans-serif",fontSize:11,color:"var(--text3)",letterSpacing:2,textTransform:"uppercase",borderBottom:"1px solid var(--border)",marginBottom:8}}>Admin Panel</div>
          {SIDE.map(([k,icon,lbl])=><div key={k} className={`admin-nav${tab===k?" active":""}`} onClick={()=>setTab(k)}><span style={{fontSize:17}}>{icon}</span><span>{lbl}</span></div>)}
        </div>
        <div className="admin-content">
          {tab==="dashboard"&&<AdminDash/>}
          {tab==="products"&&<AdminProducts toast={toast}/>}
          {tab==="coupons"&&<AdminCoupons toast={toast}/>}
          {tab==="orders"&&<AdminOrders toast={toast}/>}
          {tab==="announcements"&&<AdminAnnouncements toast={toast}/>}
          {tab==="server"&&<AdminServer toast={toast}/>}
        </div>
      </div>
    </div>
  );
}
function AdminDash(){return(<><div className="admin-title">📊 Dashboard</div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:16,marginBottom:28}}>{[["💰","$847.82","Revenue"],["📦","12","Orders"],["👑","4","Ranks"],["🎟️","89","Coupons Used"]].map(([icon,val,lbl])=><div key={lbl} className="card" style={{padding:20}}><div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/><div style={{fontSize:22,marginBottom:6}}>{icon}</div><div style={{fontFamily:"'Orbitron',sans-serif",fontSize:26,fontWeight:700,color:"var(--accent)"}}>{val}</div><div style={{fontSize:11,color:"var(--text3)",textTransform:"uppercase",letterSpacing:1,marginTop:2}}>{lbl}</div></div>)}</div><div className="admin-title" style={{fontSize:15,marginBottom:16}}>Recent Orders</div><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Order ID</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>{MOCK_ORDERS.map(o=><tr key={o.id}><td className="mono text-accent" style={{fontSize:11}}>{o.id}</td><td style={{color:"var(--text2)"}}>{o.items.map(i=>i.name).join(", ")}</td><td className="text-green mono" style={{fontSize:11}}>${o.total.toFixed(2)}</td><td><span className={`badge badge-${o.status.toLowerCase()}`}>{o.status}</span></td><td style={{color:"var(--text3)",fontSize:11}}>{o.date}</td></tr>)}</tbody></table></div></>);}
function AdminProducts({toast}){return(<><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22,flexWrap:"wrap",gap:10}}><div className="admin-title" style={{margin:0}}>⚔️ Products</div><button className="btn btn-primary btn-sm" onClick={()=>toast("Connect to backend to add.","info")}>+ Add Product</button></div><div className="tbl-wrap"><table className="tbl"><thead><tr><th></th><th>Name</th><th>Price</th><th>Type</th><th>Actions</th></tr></thead><tbody>{[...RANKS.map(r=>({...r,type:"Rank"}))]  .concat(CRATE_KEYS.map(k=>({...k,type:"Key"}))).map(p=><tr key={p.id}><td style={{fontSize:22}}>{p.emoji}</td><td style={{fontWeight:700,color:p.color||"var(--text)"}}>{p.name}</td><td className="text-green mono" style={{fontSize:12}}>${p.price}</td><td><span className="badge badge-user">{p.type}</span></td><td style={{display:"flex",gap:6,flexWrap:"wrap"}}><button className="btn btn-ghost btn-xs" onClick={()=>toast("Edit (connect to backend)","info")}>Edit</button><button className="btn btn-red btn-xs" onClick={()=>toast("Delete (connect to backend)","error")}>Del</button></td></tr>)}</tbody></table></div></>);}
function AdminCoupons({toast}){const [code,setCode]=useState("");const [disc,setDisc]=useState("");return(<><div className="admin-title">🎟️ Coupon Codes</div><div className="card" style={{padding:24,marginBottom:20}}><div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/><div style={{fontFamily:"'Orbitron',sans-serif",fontSize:13,fontWeight:700,marginBottom:16,color:"var(--text2)"}}>Create Coupon</div><div style={{display:"flex",gap:12,flexWrap:"wrap"}}><input className="form-input" style={{flex:1,minWidth:140}} placeholder="Code (e.g. SAVE25)" value={code} onChange={e=>setCode(e.target.value)}/><input className="form-input" style={{width:110}} placeholder="Discount %" value={disc} onChange={e=>setDisc(e.target.value)}/><button className="btn btn-primary btn-sm" onClick={()=>{if(!code||!disc){toast("Fill both fields.","error");return;}toast(`Coupon ${code} created!`,"success");}}>Create</button></div></div><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Code</th><th>Discount</th><th>Status</th><th>Action</th></tr></thead><tbody>{Object.entries(COUPONS).map(([c,d])=><tr key={c}><td className="mono text-accent" style={{fontSize:13,fontWeight:700}}>{c}</td><td><span className="badge" style={{background:"rgba(0,255,153,0.12)",color:"var(--green)",border:"1px solid rgba(0,255,153,0.25)"}}>{d}% OFF</span></td><td><span className="badge badge-completed">Active</span></td><td><button className="btn btn-red btn-xs" onClick={()=>toast("Delete (connect to backend)","error")}>Delete</button></td></tr>)}</tbody></table></div></>);}
function AdminOrders({toast}){return(<><div className="admin-title">📦 Orders</div><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Order ID</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Action</th></tr></thead><tbody>{MOCK_ORDERS.map(o=><tr key={o.id}><td className="mono text-accent" style={{fontSize:11}}>{o.id}</td><td style={{color:"var(--text2)",fontSize:12}}>{o.items.map(i=>i.name).join(", ")}</td><td className="text-green mono" style={{fontSize:11}}>${o.total.toFixed(2)}</td><td><span className={`badge badge-${o.status.toLowerCase()}`}>{o.status}</span></td><td style={{color:"var(--text3)",fontSize:11}}>{o.date}</td><td><button className="btn btn-green btn-xs" onClick={()=>toast("Order marked complete!","success")}>✔ Done</button></td></tr>)}</tbody></table></div></>);}
function AdminAnnouncements({toast}){const [text,setText]=useState("");return(<><div className="admin-title">📢 Announcements</div><div className="card" style={{padding:24,marginBottom:20}}><div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--accent),transparent)"}}/><div className="form-group"><label className="form-label">New Announcement</label><input className="form-input" placeholder="🎉 New event this Friday!" value={text} onChange={e=>setText(e.target.value)}/></div><button className="btn btn-primary btn-sm" onClick={()=>{if(!text){toast("Enter text.","error");return;}toast("Announcement added!","success");setText("");}}>Add</button></div><div style={{display:"flex",flexDirection:"column",gap:10}}>{TICKERS.map((a,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,padding:"12px 16px",gap:12,flexWrap:"wrap"}}><span style={{fontSize:13,color:"var(--text2)",flex:1}}>{a}</span><div style={{display:"flex",gap:8}}><span className="badge badge-completed">Active</span><button className="btn btn-red btn-xs" onClick={()=>toast("Delete (connect to backend)","error")}>Del</button></div></div>)}</div></>);}
function AdminServer({toast}){return(<><div className="admin-title">⚙️ Server Control</div><div className="card" style={{padding:28,marginBottom:20}}><div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--green),transparent)"}}/><div style={{display:"flex",gap:16,alignItems:"center",marginBottom:20}}><span style={{width:12,height:12,borderRadius:"50%",background:"var(--green)",boxShadow:"0 0 10px var(--green)",display:"block",animation:"blink 2s infinite"}}/><span style={{fontFamily:"'Orbitron',sans-serif",fontSize:17,fontWeight:700,color:"var(--green)"}}>ONLINE</span><span style={{color:"var(--text2)",fontSize:14}}>47 / 200 players</span></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>{[["Server IP","play.bedrocksmp.net"],["Bedrock IP","bedrock.bedrocksmp.net"],["Version","1.21.4"],["Port","25565 / 19132"]].map(([k,v])=><div key={k} style={{background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:8,padding:14}}><div style={{fontSize:10,color:"var(--text3)",letterSpacing:1,marginBottom:4}}>{k}</div><div className="mono text-accent" style={{fontSize:13}}>{v}</div></div>)}</div><div className="form-group"><label className="form-label">MOTD</label><input className="form-input" defaultValue="Welcome to BedrockSMP | Season 4 LIVE!"/></div><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button className="btn btn-primary btn-sm" onClick={()=>toast("Server status saved!","success")}>💾 Save</button><button className="btn btn-red btn-sm" onClick={()=>toast("Broadcast sent!","info")}>📣 Broadcast</button></div></div><div className="card" style={{padding:28}}><div className="card-bar" style={{background:"linear-gradient(90deg,transparent,var(--purple),transparent)"}}/><div style={{fontFamily:"'Orbitron',sans-serif",fontSize:14,fontWeight:700,marginBottom:16,color:"var(--text2)"}}>Payment QR Code</div><div style={{width:160,height:160,margin:"0 auto 16px",border:"2px dashed var(--border2)",borderRadius:12,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,color:"var(--text3)",fontSize:13,cursor:"pointer"}}><span style={{fontSize:36}}>📱</span><span>Upload QR Image</span></div><div className="form-group"><label className="form-label">Or paste image URL</label><input className="form-input" placeholder="https://..."/></div><button className="btn btn-purple btn-sm" onClick={()=>toast("QR code saved!","success")}>Save QR Code</button></div></>);}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("home");
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [toasts,setToasts]=useState([]);
  const [user,setUser]=useState(null);

  const toast=useCallback((msg,type="info")=>{
    const id=Date.now()+Math.random();
    setToasts(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3200);
  },[]);

  const addToCart=useCallback(item=>{
    setCart(p=>{if(p.find(x=>x.id===item.id)){toast("Already in cart!","info");return p;}toast(`${item.name} added! 🛒`,"success");return[...p,{...item}];});
  },[toast]);

  const removeFromCart=useCallback(id=>setCart(p=>p.filter(x=>x.id!==id)),[]);
  const nav=useCallback(p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});},[]);

  return(
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="bg-stars"/>
      <div className="bg-grid"/>
      <ParticlesBg/>
      <Toasts list={toasts}/>
      <CartSidebar open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} removeItem={removeFromCart} toast={toast} setPage={nav}/>
      <div style={{position:"relative",zIndex:1}}>
        <Ticker/>
        <Nav page={page} setPage={nav} cartCount={cart.length} openCart={()=>setCartOpen(true)} user={user} setUser={setUser} toast={toast}/>
        <main style={{minHeight:"calc(100vh - 96px)"}}>
          {page==="home"    &&<PageHome    setPage={nav} addToCart={addToCart}/>}
          {page==="store"   &&<PageStore   addToCart={addToCart}/>}
          {page==="orders"  &&<PageOrders  user={user} setPage={nav}/>}
          {page==="about"   &&<PageAbout/>}
          {page==="support" &&<PageSupport toast={toast}/>}
          {page==="auth"    &&<PageAuth    setUser={setUser} toast={toast} setPage={nav}/>}
          {page==="profile" &&<PageProfile user={user} setPage={nav} toast={toast}/>}
          {page==="payment" &&<PagePayment cart={cart} toast={toast} setPage={nav}/>}
          {page==="admin"   &&<PageAdmin   user={user} toast={toast} setPage={nav}/>}
        </main>
        <Footer setPage={nav}/>
      </div>
    </>
  );
}
