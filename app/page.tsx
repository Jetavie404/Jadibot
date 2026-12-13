"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowRight,Bot,Check,ChevronDown,Code2,Command,Github,Layers3,LockKeyhole,Menu,MessageCircle,QrCode,ShieldCheck,Sparkles,Terminal,Zap} from "lucide-react";
const features=[{icon:QrCode,title:"Pairing yang praktis",text:"Alur penghubungan perangkat yang jelas dengan status koneksi dalam satu tempat."},{icon:Layers3,title:"Kelola beberapa bot",text:"Pisahkan sesi, beri nama, dan pantau ringkasan instance dari satu workspace."},{icon:ShieldCheck,title:"Kontrol tetap di tanganmu",text:"Panduan keamanan dan kontrol sesi dirancang agar mudah dipahami."},{icon:Zap,title:"Ringan dan responsif",text:"Antarmuka cepat dengan navigasi sederhana untuk desktop maupun ponsel."},{icon:Code2,title:"Developer friendly",text:"Fondasi Next.js yang rapi dan siap dikembangkan dengan integrasi backend."},{icon:MessageCircle,title:"Panduan terpusat",text:"Temukan langkah awal, FAQ, dan informasi penggunaan di satu halaman."}];

const terminalSteps=[
 {kind:"command",text:"npm install JetavieMD"},
 {kind:"output",text:"Resolving packages..."},
 {kind:"success",text:"✓ Demo dependency check complete"},
 {kind:"command",text:"npx jetaviemd init --workspace jadibot"},
 {kind:"output",text:"Preparing your workspace"},
 {kind:"success",text:"✓ Workspace configuration ready"},
 {kind:"command",text:"jetaviemd start"},
 {kind:"output",text:"Starting Jadibot preview runtime..."},
 {kind:"success",text:"✓ Preview running at http://localhost:3000"}
];
function TerminalDemo(){
 const [step,setStep]=useState(0);
 const [typed,setTyped]=useState("");
 const [visible,setVisible]=useState<string[]>([]);
 useEffect(()=>{
  let index=0,character=0,active=true,timer:ReturnType<typeof setTimeout>;
  const tick=()=>{
   if(!active)return;
   if(index>=terminalSteps.length){timer=setTimeout(()=>{if(!active)return;index=0;character=0;setVisible([]);setTyped("");timer=setTimeout(tick,450)},2200);return}
   const item=terminalSteps[index];
   if(item.kind==="command"){
    if(character<item.text.length){character++;setTyped(item.text.slice(0,character));timer=setTimeout(tick,48)}
    else{setVisible(old=>[...old,"$ "+item.text]);setTyped("");index++;character=0;timer=setTimeout(tick,550)}
   }else{
    setVisible(old=>[...old,item.text]);index++;timer=setTimeout(tick,item.kind==="success"?850:520)
   }
   setStep(index);
  };
  timer=setTimeout(tick,650);
  return()=>{active=false;clearTimeout(timer)};
 },[]);
 return <div className="terminal-widget glass"><div className="terminal-head"><span className="terminal-lights"><i/><i/><i/></span><b><Terminal size={13}/> JETAVIE TERMINAL</b><small><i/> LIVE PREVIEW</small></div><div className="terminal-screen" aria-label="Animated terminal demonstration"><div className="terminal-meta"><span>DEMO ENVIRONMENT</span><span>{String(Math.min(step,terminalSteps.length)).padStart(2,"0")} / {terminalSteps.length}</span></div><div className="terminal-lines">{visible.slice(-8).map((line,i)=><p className={line.startsWith("✓")?"terminal-success":line.startsWith("$")?"terminal-command":"terminal-output"} key={i}>{line}</p>)}{step<terminalSteps.length&&<p className="terminal-current">{terminalSteps[step]?.kind==="command"?"$ ":""}{typed}<span className="terminal-cursor">▋</span></p>}</div><div className="terminal-status"><span><i/> PROCESS SIMULATION</span><span>JETAVIE404 / V1.0</span></div></div></div>
}
\nexport default function Home(){const [menu,setMenu]=useState(false);return <main>
<nav className="nav-wrap"><div className="nav glass"><Link href="/" className="brand"><span className="brand-mark"><Bot size={19}/></span>Jetavie<span className="brand-muted">404</span></Link><div className="nav-links"><a href="#features">Fitur</a><a href="#how">Cara kerja</a><a href="#faq">FAQ</a></div><div className="nav-actions"><a className="nav-github" href="https://github.com/Jetavie404/Jadibot" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><Link className="button button-small" href="/dashboard">Get started <ArrowRight size={15}/></Link></div><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Menu"><Menu/></button></div>{menu&&<div className="mobile-panel glass"><a href="#features">Fitur</a><a href="#how">Cara kerja</a><a href="#faq">FAQ</a><Link href="/dashboard">Get started →</Link></div>}</nav>
<section className="hero section-shell"><div className="hero-copy"><div className="eyebrow"><i className="live-dot"/> INTRODUCING JETAVIE404 JADIBOT <span className="eyebrow-version">V1.0</span></div><h1>One space.<br/><span>All your bots.</span></h1><p className="hero-lead">Kelola perjalanan WhatsApp bot kamu dengan cara yang lebih simpel. Satu dashboard, tampilan jernih, dan pengalaman yang dibuat untuk fokus.</p><div className="hero-cta"><Link href="/dashboard" className="button">Get started <ArrowRight size={17}/></Link><a href="#features" className="button button-ghost">Explore features <ChevronDown size={16}/></a></div></div><TerminalDemo/>
<div className="hero-visual"><div className="orb orb-one"/><div className="orb orb-two"/><div className="dashboard-preview glass"><div className="preview-top"><span>● ● ●</span> JETAVIE CONSOLE <small>● PREVIEW</small></div><div className="preview-body"><aside className="preview-side"><Bot/><Layers3/><MessageCircle/><Command/></aside><div className="preview-main"><div className="preview-heading"><div><small>OVERVIEW</small><h3>Good day, creator.</h3></div><div className="avatar">J</div></div><div className="stat-grid"><div className="stat-card"><span>Active sessions</span><strong>—</strong><small>Connect a bot to begin</small></div><div className="stat-card"><span>Total instances</span><strong>0</strong><small>Ready when you are</small></div></div><div className="session-card"><div className="session-title">YOUR SESSIONS <span>0 BOT</span></div><div className="empty-preview"><div className="empty-icon"><Bot size={24}/></div><b>Your workspace is ready</b><small>Your bot sessions will appear here.</small><span className="fake-button">＋ Create session</span></div></div></div></div></div><div className="float-chip chip-top"><Sparkles size={17}/><span><b>Simple workspace</b><small>Everything in one place</small></span></div><div className="float-chip chip-bottom"><ShieldCheck size={17}/><span><b>Built with care</b><small>Clean. Focused. Modern.</small></span></div></div></section>
<section className="trust-row section-shell"><span>DESIGNED FOR A BETTER WORKFLOW</span><div><span><Zap size={15}/> Lightweight</span><span><LockKeyhole size={15}/> Safety-minded</span><span><Layers3 size={15}/> Organized</span></div></section>
<section id="features" className="section-shell content-section"><div className="section-heading"><div className="eyebrow">WHAT YOU GET</div><h2>Everything starts with<br/><span>a clearer workspace.</span></h2><p>Fondasi yang dibuat supaya mengelola bot terasa lebih mudah, bukan lebih rumit.</p></div><div className="feature-grid">{features.map(({icon:Icon,title,text},i)=><article className="feature-card glass" key={title}><div className="feature-icon"><Icon size={20}/></div><span className="feature-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
<section id="how" className="section-shell how-section"><div className="how-panel glass"><div className="how-copy"><div className="eyebrow">GET STARTED IN MINUTES</div><h2>Mulai dari ruang<br/><span>kerja yang kosong.</span></h2><p>Buka dashboard, siapkan workspace, lalu ikuti petunjuk integrasi ketika backend bot sudah dikonfigurasi.</p><Link href="/dashboard" className="button">Open dashboard <ArrowRight size={16}/></Link></div><div className="steps"><div className="step"><span>01</span><div><b>Buka dashboard</b><small>Masuk ke workspace Jadibot.</small></div><Check size={17}/></div><div className="step"><span>02</span><div><b>Siapkan konfigurasi</b><small>Atur nama dan detail sesi bot.</small></div><span className="step-pending">NEXT</span></div><div className="step"><span>03</span><div><b>Hubungkan perangkat</b><small>Lanjutkan pairing saat backend tersedia.</small></div><span className="step-pending">NEXT</span></div></div></div></section>
<section id="faq" className="section-shell faq-section"><div className="section-heading"><div className="eyebrow">GOOD TO KNOW</div><h2>Questions, <span>answered.</span></h2></div><div className="faq-list"><details><summary>Apa itu Jetavie404 Jadibot?<ChevronDown size={17}/></summary><p>Dashboard untuk membantu mengelola sesi WhatsApp bot dalam satu workspace.</p></details><details><summary>Apakah semua fitur sudah aktif di V1?<ChevronDown size={17}/></summary><p>V1 ini merupakan fondasi antarmuka. Pairing WhatsApp, penyimpanan sesi, autentikasi, dan pengelolaan instance membutuhkan integrasi backend sebelum digunakan secara nyata.</p></details><details><summary>Apakah bisa dibuka dari HP?<ChevronDown size={17}/></summary><p>Bisa. Layout responsif untuk layar ponsel, tablet, dan desktop.</p></details></div></section>
<footer className="section-shell footer"><Link href="/" className="brand"><span className="brand-mark"><Bot size={18}/></span>Jetavie<span className="brand-muted">404</span></Link><span>© 2026 Jetavie404. Crafted for a simpler workflow.</span><a href="https://github.com/Jetavie404/Jadibot" target="_blank" rel="noreferrer">Open source <ArrowRight size={14}/></a></footer></main>}
