'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {studies} from '@/data/studies';

import type {Repo} from '@/data/public-repos';
import {ArrowUpRight,GitFork,BookOpen} from 'lucide-react';

export default function Gallery({repos}:{repos:Repo[]}){
 const more=repos.filter(r=>!studies.some(p=>p.repo.toLowerCase()===r.name.toLowerCase()))
 const [ready,setReady]=useState(false)
 useEffect(()=>setReady(true),[])
 const [filter,set]=useState('All');
 const [query,search]=useState('');
 const matches=(p:{title:string;focus:string;tags:string[];repo:string})=>(filter==='All'||p.tags.includes(filter))&&[p.title,p.repo,p.focus,...p.tags].join(' ').toLowerCase().includes(query.toLowerCase().trim());
 const list=studies.filter(matches)
 const results=more.filter(r=>matches({...r,title:r.name,repo:r.name})).sort((a,b)=>a.name.localeCompare(b.name))
 const count=list.length+results.length
 return <div className="space-y-5">
  <div className="flex flex-wrap items-center gap-2">
   {['All','AI','Python','Web','Rust','Android','Tools'].map(t=><button disabled={!ready} key={t} aria-pressed={filter===t} onClick={()=>set(t)} className="rounded-full border px-3 py-1.5 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{t}</button>)}
   <input disabled={!ready} aria-label="Search projects" value={query} onChange={e=>search(e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm sm:ml-auto sm:w-44" placeholder="Search projects"/>
  </div>
  <p role="status" className="text-sm text-muted-foreground">{count} {count===1?'project':'projects'}{!count&&<button className="ml-3 underline" onClick={()=>{set('All');search('')}}>Clear filters</button>}</p>
  <div className="grid gap-5 sm:grid-cols-2">
   {list.map(p=><Link key={p.slug} href={'/projects/'+p.slug} className="group overflow-hidden rounded-xl border transition-colors hover:border-foreground/50">
    {p.image&&<Image unoptimized loading="eager" src={p.image} width={960} height={540} sizes="(max-width:640px) 92vw,400px" alt={p.title+' interface'} className="aspect-video w-full border-b object-cover object-top"/>}
    <div className="space-y-2 p-4"><h2 className="font-serif text-2xl">{p.title} ↗</h2><p className="text-sm">{p.focus}</p><p className="text-xs text-muted-foreground">{p.tags.join(' · ')}</p></div>
   </Link>)}
  </div>
  {!!results.length && <section aria-label="More public repositories">
   <h2 className="font-serif text-2xl mb-4">Public repositories</h2>
   <div className="grid gap-3 sm:grid-cols-2">
    {results.map(r=><a key={r.name} data-repo={r.name} href={'https://github.com/0xSHSH/'+r.name} target="_blank" rel="noopener noreferrer" className="flex min-w-0 flex-col gap-2 rounded-xl border p-4 transition-colors hover:border-foreground/50 hover:bg-muted/40">
      <div className="flex items-center gap-2 font-semibold">
       {r.fork?<GitFork size={16} aria-label="Fork"/>:<BookOpen size={16}/>}
       <span className="break-all">{r.name}</span><ArrowUpRight size={16} className="ml-auto shrink-0"/>
      </div>
      <p className="text-sm text-muted-foreground">{r.focus}</p>
      <span className="mt-auto pt-1 text-xs">{[...r.tags,r.fork?'Fork':'GitHub'].join(' · ')}</span>
    </a>)}
   </div>
  </section>}
 </div>
}
