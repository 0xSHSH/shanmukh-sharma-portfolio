'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { studies } from '@/data/studies';

const links = [
  ['Home', '/'], ['All projects', '/projects'], ['Recruiter view', '/recruiter'],
  ['Now', '/now'], ['Ask Shanmukh', '/ask'], ['Guestbook', '/guestbook'],
  ['Open source', '/#github-activity'], ['Contact', '/#contact'],
  ...studies.map(s=>[s.title, '/projects/'+s.slug])
];

export function PortfolioTools() {
 const [ready,setReady]=useState(false)
 useEffect(()=>setReady(true),[])
  const dialog=useRef<HTMLDialogElement>(null);
  const [query,setQuery]=useState('');
  const path=usePathname();
  const open=()=>{setQuery('');dialog.current?.showModal();dialog.current?.querySelector('input')?.focus()};
  useEffect(()=>{
    const handler=(e:KeyboardEvent)=>{
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();
        if(dialog.current?.open) dialog.current.close(); else open()
      }
    };
    window.addEventListener('keydown',handler);
    return ()=>window.removeEventListener('keydown',handler)
  },[]);
  useEffect(()=>{dialog.current?.close()},[path]);
  const matches=links.filter(([name])=>name.toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <button disabled={!ready} type="button" className="rounded-md border px-3 py-2 text-sm hover:bg-muted" onClick={open}>Explore <kbd className="ml-1 hidden text-xs text-muted-foreground sm:inline">⌘ / Ctrl K</kbd></button>
    <dialog aria-label="Explore portfolio" ref={dialog} className="w-[92%] max-w-md rounded-xl border bg-background p-4 text-foreground shadow-xl backdrop:bg-black/50" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <div className="flex gap-2">
        <input aria-label="Find a page" placeholder="Find a page or project" value={query} className="min-w-0 flex-1 rounded-md border bg-transparent px-3 py-2" onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')dialog.current?.querySelector('a')?.click()}}/>
        <button onClick={()=>dialog.current?.close()} className="px-2 text-sm">Close</button>
      </div>
      <nav className="mt-3 max-h-[52vh] overflow-auto">
        {matches.map(([name,url])=><Link className="block rounded-md p-2 text-left text-sm hover:bg-muted focus:bg-muted" key={url} href={url} onClick={()=>dialog.current?.close()}>{name}</Link>)}
        {!matches.length&&<p className="p-2 text-sm">No matching page. Try Projects.</p>}
      </nav>
    </dialog>
  </>
}

export function PuneTime(){
 const [time,set]=useState('');
 useEffect(()=>{
   const format=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'});
   const tick=()=>set(format.format(new Date()));
   tick();const id=setInterval(tick,15000);return ()=>clearInterval(id)
 },[]);
 return <span className="tabular-nums">{time&&' · '+time+' IST'}</span>
}

export function Share(){
 const [status,set]=useState('');
 return <details className="mt-3 text-sm">
   <summary className="cursor-pointer text-muted-foreground">Share portfolio</summary>
   <Image src="/share.png" alt="QR code linking to Shanmukh’s portfolio" width={152} height={152} unoptimized className="mx-auto my-3"/>
   <button className="underline underline-offset-4" onClick={async()=>{
     const url='https://shanmukh-sharma-portfolio.vercel.app/';
     try{await navigator.clipboard.writeText(url);set('Link copied')}catch{set(url)}
   }}>Copy link</button>
   <p role="status" className="break-all">{status}</p>
 </details>
}
