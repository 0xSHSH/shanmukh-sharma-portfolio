import { Inside } from '@/components/inside';
import Gallery from './gallery';
export const metadata={title:'Projects',alternates:{canonical:'/projects'}};
export default function Projects(){
 return <Inside><div><h1 className="font-serif text-5xl">Projects</h1><p className="mt-3 text-muted-foreground">Explore the problem, implementation and a way to test each project.</p></div><Gallery/></Inside>
}
