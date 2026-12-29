import {studies} from '@/data/studies';
import {Inside} from '@/components/inside';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
type Route = {params:{slug:string}};
export const generateStaticParams=()=>studies.map(({slug})=>({slug}));
export function generateMetadata({params}:Route){
 const s=studies.find(p=>p.slug===params.slug);
 return {title:s?.title,description:s?.focus,alternates:{canonical:'/projects/'+params.slug},openGraph:{title:s?.title,description:s?.focus,url:'/projects/'+params.slug,images:[s?.image||'/og.png']}}
}
export default function Project({params}:Route){
 const s=studies.find(p=>p.slug===params.slug);
 if(!s)notFound();
 return <Inside>
  <div className="space-y-4"><Link className="text-sm text-muted-foreground" href="/projects">All projects</Link>
   <h1 className="font-serif text-5xl">{s.title}</h1><p>{s.focus}</p><p className="text-sm text-muted-foreground">{s.tags.join(' · ')}</p>
   <div className="flex gap-4 text-sm underline underline-offset-4">{s.demo&&<a href={s.demo}>Live demo ↗</a>}<a href={'https://github.com/0xSHSH/'+s.repo}>Source code ↗</a></div>
  </div>
  {s.image&&<Image unoptimized alt={s.title+' screenshot'} width={1440} height={900} sizes="(max-width:900px) 95vw,848px" priority src={s.image} className="h-auto w-full rounded-xl border"/>}
  {[['Problem',s.challenge],['Implementation',s.approach],['Try it',s.check]].map(([label,value])=><section key={label} className="max-w-2xl space-y-2"><h2 className="font-serif text-2xl">{label}</h2><p className="leading-7 text-muted-foreground">{value}</p></section>)}
  <Link href="/projects" className="inline-block underline underline-offset-4">Explore more projects</Link>
 </Inside>
}
