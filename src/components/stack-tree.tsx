import { Cpu } from 'lucide-react';
import Link from 'next/link';
import styles from './stack.module.css';

const branches = [
  ['React','fintech','#22bdda',12,10],
  ['Next.js','talentgraph','#999999',37,10],
  ['TypeScript','algoviz','#398cf2',63,10],
  ['JavaScript','pylib','#eac624',88,10],
  ['FastAPI','talentgraph','#08bba8',12,36],
  ['Python','threat-detection','#f2b744',88,36],
  ['MongoDB','fintech','#40bc66',12,64],
  ['SQL','replyforge','#809ff7',88,64],
  ['Node.js','javamail','#7db750',12,90],
  ['WebGL','aether','#ed6695',37,90],
  ['AI Agents','agentfleet','#a380fa',63,90],
  ['GitHub','handbook','#929292',88,90],
] as const;

export function StackTree({icons}:{icons:Record<string,React.ReactNode>}) {
  return <div id="tech-stack" className={styles.tree}>
    <div className={styles.core}><Cpu size={18}/> Tech stack</div>
    {branches.map(([name,slug,color,x,y],i)=>{
      const outer = y===10 || y===90;
      const d = outer
        ? `M ${39+(i%4)*7.33} 50 C ${39+(i%4)*7.33} ${y<50?29:71} ${x}  ${y<50?39:61} ${x} ${y}`
        : `M 50 ${y<50?48:52} C ${x<50?27:73} ${y<50?48:52} ${x<50?33:67} ${y} ${x} ${y}`;
      return <Link key={name} href={'/projects/'+slug} className={styles.branch}
        style={{color}} aria-label={name+' · '+slug+' case study'}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.wire}>
          <path d={d} pathLength="100" opacity=".52"/>
          <path d={d} pathLength="100" className={styles.pulse} style={{animationDelay:-i*.43+'s'}}/>
        </svg>
        <span className={styles.node} style={{left:x+'%',top:y+'%'}}>
          <span className={styles.logo}>{icons[name]}</span>
          <span className="text-foreground">{name}</span>
        </span>
      </Link>
    })}
  </div>
}