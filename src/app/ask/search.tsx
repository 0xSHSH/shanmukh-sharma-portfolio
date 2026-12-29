'use client'
import Link from 'next/link'
import {useEffect,useState} from 'react'
import {studies,contributions} from '@/data/studies'
export default function Search({summary,email,skills}:{summary:string,email:string,skills:string}){
 const [ready,setReady]=useState(false)
 useEffect(()=>setReady(true),[])
 const [q,set]=useState('')
 const words=q.toLowerCase().match(/[a-z0-9]+/g)||[]
 const terms=words.filter(w=>!['does','experience','know','list','some','best','which','what','the','his','have','has','shanmukh','sharma','projects','project','work','show','me','i','is','a','he','does','using','are','you','your','and','with','in','on','can','how','to','did','use','about','any','built','tools','made'].includes(w))
 const matches=studies.filter(s=>terms.every(t=>[s.title,s.focus,...s.tags].join(' ').toLowerCase().split(/[^a-z0-9]+/).includes(t)))
 const ask=(re:RegExp)=>re.test(q.toLowerCase())
 return <div className="space-y-5">
 <input disabled={!ready} type="search" aria-label="Ask about Shanmukh" placeholder="Which projects use Rust?" className="w-full rounded-xl border bg-background p-4" value={q} onChange={e=>set(e.target.value)}/>
 <div className="flex flex-wrap gap-2">{['AI projects','Rust','Open source','Internship','Skills','Contact'].map(t=><button disabled={!ready} key={t} className="rounded-full border px-3 py-1.5 text-sm hover:bg-muted" onClick={()=>set(t)}>{t}</button>)}</div>
 <section aria-live="polite" className="space-y-4 text-sm leading-6">
 {!q.trim()?null:ask(/contact|email|reach|hire/)?<a className="underline" href={'mailto:'+email}>{email}</a>:
 ask(/contribut|open.source|pull request/)?contributions.map(([org,title,url])=><a key={url} className="block underline" href={url}>{org} · {title}</a>):
 ask(/intern|educat|stud(y|ies)|university|graduate|location/)?<p>{summary}</p>:
 ask(/skills|stack/)?<p>{skills}</p>:
 matches.length&&(terms.length||ask(/project|work/))?matches.map(s=><Link key={s.slug} className="block border-b pb-4" href={'/projects/'+s.slug}><strong>{s.title} ↗</strong><p>{s.approach}</p></Link>):
 <p>I couldn’t find that in the portfolio. Try one technology or <Link className="underline" href="/#contact">ask directly</Link>.</p>}
 </section></div>
}