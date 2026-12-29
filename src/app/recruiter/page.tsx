import { Inside } from '@/components/inside'
import { DATA } from '@/data/resume'
import { studies } from '@/data/studies'
import Link from 'next/link'
export const metadata={title:'Recruiter view',alternates:{canonical:'/recruiter'}}
export default function Recruiter(){
 return <Inside>
  <div className="space-y-3"><h1 className="font-serif text-5xl">{DATA.name}</h1>
   <p>{DATA.title} · Pune, India</p>
   <p className="text-muted-foreground">{DATA.availability}</p>
   <div className="flex flex-wrap gap-4 text-sm underline underline-offset-4">
   <a href={'mailto:'+DATA.contact.email}>{DATA.contact.email}</a>
   <a href={DATA.contact.social.LinkedIn.url}>LinkedIn</a>
   <a href={DATA.resumeUrl}>View PDF</a><a download href={DATA.resumeUrl}>Download résumé</a>
   </div></div>
  <section><h2 className="font-serif text-2xl">Experience</h2>
   {DATA.work.map(w=><div key={w.company} className="mt-3 border-l pl-4 text-sm leading-6"><strong>{w.title} · {w.company}</strong><p>{w.start} – {w.end}</p><p className="text-muted-foreground">{w.description.split('\n').slice(0,3).join(' ')}</p></div>)}</section>
  <section><h2 className="font-serif text-2xl">Core skills</h2><p className="mt-2 text-sm">{DATA.skills.slice(0,13).join(' · ')}</p></section>
  <section><h2 className="font-serif text-2xl">Selected projects</h2>
  {studies.slice(0,3).map(s=><p className="mt-2 text-sm" key={s.slug}><Link href={'/projects/'+s.slug} className="underline">{s.title}</Link> · {s.focus}</p>)}</section>
  <section><h2 className="font-serif text-2xl">Education & certifications</h2>
  {DATA.education.map(e=><p className="mt-2 text-sm" key={e.school}>{e.school} · {e.degree} · {e.period}</p>)}
  {DATA.certifications.map(c=><p key={c.name} className="mt-2 text-sm">{c.name} · {c.issuer}</p>)}</section>
 </Inside>
}