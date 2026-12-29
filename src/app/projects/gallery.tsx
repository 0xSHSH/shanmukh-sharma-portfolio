'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {studies} from '@/data/studies';

export default function Gallery(){
 const [ready,setReady]=useState(false)
 useEffect(()=>setReady(true),[])
 const [filter,set]=useState('All');
 const [query,search]=useState('');
 const list=studies.filter(p=>(filter==='All'||p.tags.includes(filter))&&[p.title,p.focus,...p.tags].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
 return <div className="space-y-5">
  <div className="flex flex-wrap items-center gap-2">
   {['All','AI','Python','Web','Rust','Android','Tools'].map(t=><button disabled={!ready} key={t} aria-pressed={filter===t} onClick={()=>set(t)} className="rounded-full border px-3 py-1.5 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{t}</button>)}
   <input disabled={!ready} aria-label="Search projects" value={query} onChange={e=>search(e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm sm:ml-auto sm:w-44" placeholder="Search projects"/>
  </div>
  <p role="status" className="text-sm text-muted-foreground">{list.length} {list.length===1?'project':'projects'}{!list.length&&<button className="ml-3 underline" onClick={()=>{set('All');search('')}}>Clear filters</button>}</p>
  <div className="grid gap-5 sm:grid-cols-2">
   {list.map(p=><Link key={p.slug} href={'/projects/'+p.slug} className="group overflow-hidden rounded-xl border transition-colors hover:border-foreground/50">
    {p.image&&<Image unoptimized loading="eager" src={p.image} width={960} height={540} sizes="(max-width:640px) 92vw,400px" alt={p.title+' interface'} className="aspect-video w-full border-b object-cover object-top"/>}
    <div className="space-y-2 p-4"><h2 className="font-serif text-2xl">{p.title} ↗</h2><p className="text-sm">{p.focus}</p><p className="text-xs text-muted-foreground">{p.tags.join(' · ')}</p></div>
   </Link>)}
  </div>
 </div>
}
