import { publicRepos } from '@/data/public-repos';
import { Inside } from '@/components/inside';
import Gallery from './gallery';
export const metadata={title:'Projects',alternates:{canonical:'/projects'}};
export default async function Projects(){
 return <Inside><div><h1 className="font-serif text-5xl">Projects</h1><p className="mt-3 text-muted-foreground">Explore case studies and browse my public GitHub repositories.</p></div><Gallery repos={await publicRepos()}/></Inside>
}
