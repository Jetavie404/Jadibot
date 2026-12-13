"use client";

import {useEffect,useRef,useState} from "react";
import {Bot,MessageCircle,Send,ShieldCheck,Trash2,X} from "lucide-react";

type ChatMessage={id:string;role:"user"|"assistant";text:string;time:number};
const STORAGE_KEY="jetavie404:kyamz-chat:v1";

export default function SupportChat(){
 const[open,setOpen]=useState(false);
 const[input,setInput]=useState("");
 const[messages,setMessages]=useState<ChatMessage[]>([]);
 const[ready,setReady]=useState(false);
 const bottomRef=useRef<HTMLDivElement>(null);

 useEffect(()=>{
  if(!open)return;
  const previousHtml=document.documentElement.style.overflow;
  const previousBody=document.body.style.overflow;
  const previousOverscroll=document.body.style.overscrollBehavior;
  document.documentElement.style.overflow="hidden";
  document.body.style.overflow="hidden";
  document.body.style.overscrollBehavior="none";
  return()=>{
   document.documentElement.style.overflow=previousHtml;
   document.body.style.overflow=previousBody;
   document.body.style.overscrollBehavior=previousOverscroll;
  };
 },[open]);

 useEffect(()=>{
  try{
   const saved=localStorage.getItem(STORAGE_KEY);
   if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed))setMessages(parsed)}
  }catch{}
  setReady(true);
 },[]);
 useEffect(()=>{
  if(ready){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(messages))}catch{}}
  if(open)bottomRef.current?.scrollIntoView({behavior:"smooth",block:"end"});
 },[messages,open,ready]);

 function sendMessage(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  const text=input.trim();
  if(!text)return;
  const now=Date.now();
  setMessages(old=>[...old,{id:String(now),role:"user",text,time:now}]);
  setInput("");
  const reply:ChatMessage={id:String(now+1),role:"assistant",text:"Pesanmu sudah tersimpan di percakapan ini. AI Kyamz sedang dalam tahap persiapan dan belum terhubung ke knowledge base Jetavie404, jadi belum bisa memberikan jawaban otomatis yang akurat. Untuk sekarang, chat ini menjadi tempat menyimpan pertanyaan dan riwayat bantuanmu.",time:now+1};
  window.setTimeout(()=>setMessages(old=>[...old,reply]),450);
 }
 function clearChat(){
  if(!window.confirm("Hapus seluruh riwayat chat Kyamz dari perangkat ini?"))return;
  setMessages([]);
  try{localStorage.removeItem(STORAGE_KEY)}catch{}
 }
 return <>
  {open&&<div className="kyamz-scroll-guard" aria-hidden="true" />}
  {open&&<section className="kyamz-panel glass" role="dialog" aria-label="Chat dengan Kyamz" aria-modal="false">
   <header className="kyamz-head"><div className="kyamz-avatar"><Bot size={20}/></div><div className="kyamz-title"><b>Kyamz</b><span><i/> Jetavie404 Assistant · Preview</span></div><button className="kyamz-icon-button" onClick={clearChat} aria-label="Hapus riwayat chat" title="Hapus riwayat"><Trash2 size={16}/></button><button className="kyamz-icon-button" onClick={()=>setOpen(false)} aria-label="Tutup chat"><X size={18}/></button></header>
   <div className="kyamz-intro"><div className="kyamz-intro-icon"><ShieldCheck size={19}/></div><b>Halo! Aku Kyamz.</b><p>Tempat bertanya dan menyimpan percakapan bantuan Jetavie404. AI assistant sedang disiapkan.</p></div>
   <div className="kyamz-messages" aria-live="polite">
    {messages.map(message=><div className={"kyamz-message "+(message.role==="user"?"is-user":"is-assistant")} key={message.id}><span>{message.text}</span><small>{new Date(message.time).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}</small></div>)}
    <div ref={bottomRef}/>
   </div>
   <form className="kyamz-form" onSubmit={sendMessage}><input value={input} onChange={event=>setInput(event.target.value)} placeholder="Tulis pertanyaan..." aria-label="Tulis pesan" maxLength={2000}/><button type="submit" disabled={!input.trim()} aria-label="Kirim pesan"><Send size={17}/></button></form>
   <div className="kyamz-foot">Riwayat tersimpan di browser/perangkat ini.</div>
  </section>}
  <button className={"kyamz-fab "+(open?"is-open":"")} onClick={()=>setOpen(value=>!value)} aria-label={open?"Tutup chat Kyamz":"Buka chat Kyamz"} aria-expanded={open}>{open?<X size={22}/>:<MessageCircle size={23}/>}<span className="kyamz-fab-label">CS Kyamz</span></button>
 </>;
}
