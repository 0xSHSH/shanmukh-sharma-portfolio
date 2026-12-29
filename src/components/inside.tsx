import Link from 'next/link';
import {PortfolioTools} from './portfolio-tools';
export function Inside({children}:{children:React.ReactNode}){
 return <main className="mx-auto max-w-4xl space-y-8 px-6 pb-32 pt-10 sm:pt-16">
  <nav className="flex items-center justify-between text-sm print:hidden"><Link href="/" className="font-serif text-xl">← Shanmukh Sharma</Link><PortfolioTools/></nav>
  {children}
 </main>
}
