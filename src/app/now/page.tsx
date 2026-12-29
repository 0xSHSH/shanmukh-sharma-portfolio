import {Inside} from '@/components/inside'
import Link from 'next/link'
export const metadata={title:'Now',alternates:{canonical:'/now'}}
export default function Now(){
 return <Inside><h1 className="font-serif text-5xl">Now</h1>
 <div className="max-w-2xl space-y-6 leading-7">
 <p>I’m studying Information Technology in Pune, with graduation expected in 2027. Two questions connect my recent projects.</p>
 <h2 className="font-serif text-2xl">How quickly can a beginner try an idea?</h2>
 <p>In <Link className="underline" href="/projects/pylib">PyLib</Link>, I moved the Python runtime into the browser. A learner can change a rule and see the output before installing anything.</p>
 <h2 className="font-serif text-2xl">How can an engineer check an AI decision?</h2>
 <p>The <Link className="underline" href="/projects/handbook">AI Engineer Handbook</Link> lets readers change the assumptions behind a cost estimate. <Link className="underline" href="/projects/talentgraph">TalentGraph</Link> makes the evidence behind a ranking visible.</p>
 <Link className="inline-block underline" href="/#contact">Get in touch</Link></div></Inside>
}