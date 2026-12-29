import {Inside} from '@/components/inside'
import {DATA} from '@/data/resume'
import Search from './search'
export const metadata={title:'Ask Shanmukh',alternates:{canonical:'/ask'}}
export default function Ask(){
 return <Inside><h1 className="font-serif text-5xl">Ask Shanmukh</h1><p className="text-muted-foreground">Search my published work and experience. Questions stay in this tab. Answers come from portfolio entries.</p><Search summary={DATA.summary} email={DATA.contact.email} skills={DATA.skills.join(', ')}/></Inside>
}