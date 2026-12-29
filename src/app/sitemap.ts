import { studies } from '@/data/studies'
import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
 const base=new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://shanmukh-sharma-portfolio.vercel.app')
 return ['/','/projects','/ask','/now','/recruiter','/guestbook',...studies.map(s=>'/projects/'+s.slug)].map(path=>({url:new URL(path,base).href}))
}