import {Inside} from '@/components/inside'
import {DATA} from '@/data/resume'
export const metadata={title:'Guestbook',alternates:{canonical:'/guestbook'}}
const approved: {name:string;note:string}[]=[]
export default function Guestbook(){
 const body='My note: \n\nDisplay name: \nI agree to publish the note and display name: yes / no'
 return <Inside><h1 className="font-serif text-5xl">Guestbook</h1>
 <p className="max-w-xl">What did you build or try? Send me a short note. I review submissions by email and only publish notes with explicit permission.</p>
 <a className="inline-block rounded-md border px-4 py-2 hover:bg-muted" href={'mailto:'+DATA.contact.email+'?subject=Portfolio%20guestbook&body='+encodeURIComponent(body)}>Draft a note in your email app ↗</a>
 {approved.length?approved.map(n=><blockquote key={n.note} className="border-l pl-4">{n.note} — {n.name}</blockquote>):<p className="text-sm text-muted-foreground">No published notes yet.</p>}
 </Inside>
}