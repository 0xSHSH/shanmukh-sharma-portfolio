import { StackTree } from '@/components/stack-tree';
import { Box } from 'lucide-react';
import { PortfolioTools, PuneTime, Share } from '@/components/portfolio-tools';
import { studies, contributions } from '@/data/studies';
import Github from '@/components/Github';
import { AnimatedText } from '@/components/animated-text';
import { Icons } from '@/components/icons';
import BlurFade from '@/components/magicui/blur-fade';
import { ProjectCard } from '@/components/project-card';
import { ResumeCard } from '@/components/resume-card';
import Anthropic from '@/components/technologies/Anthropic';
import CSS from '@/components/technologies/CSS';
import ExpressJs from '@/components/technologies/ExpressJs';
import FastApi from '@/components/technologies/FastApi';
import Figma from '@/components/technologies/Figma';
import Firebase from '@/components/technologies/Firebase';
import Gemini from '@/components/technologies/Gemini';
import Git from '@/components/technologies/Git';
import GithubIcon from '@/components/technologies/Github';
import Html from '@/components/technologies/Html';
import Java from '@/components/technologies/Java';
import JavaScript from '@/components/technologies/JavaScript';
import LangChainIcon from '@/components/technologies/LangChainIcon';
import MongoDBIcon from '@/components/technologies/MongoDB';
import MySQL from '@/components/technologies/MySQL';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import Oracle from '@/components/technologies/Oracle';
import Postman from '@/components/technologies/Postman';
import Python from '@/components/technologies/Python';
import ReactIcon from '@/components/technologies/ReactIcon';
import Render from '@/components/technologies/Render';
import TailwindCssIcon from '@/components/technologies/TailwindCss';
import TypeScriptIcon from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';
import { ThemeAvatar } from '@/components/theme-avatar';
import { buttonVariants } from '@/components/ui/button';
import { DATA } from '@/data/resume';
import { cn } from '@/lib/utils';
import {
  Bot,
  Database,
  FileSearch,
  FileText,
  Github as GithubLucide,
  Linkedin,
  Mail,
  Network,
  Terminal,
  Unplug,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { existsSync } from 'fs';
import path from 'path';

const BLUR_FADE_DELAY = 0.04;

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  WebGL: <Box />,
  Python: <Python />,
  Java: <Java />,
  JavaScript: <JavaScript />,
  TypeScript: <TypeScriptIcon />,
  SQL: <Database strokeWidth={2.25} />,
  React: <ReactIcon />,
  'Next.js': <NextJs />,
  'Tailwind CSS': <TailwindCssIcon />,
  HTML: <Html />,
  CSS: <CSS />,
  FastAPI: <FastApi />,
  'Node.js': <NodeJs />,
  'Express.js': <ExpressJs />,
  'REST APIs': <Network strokeWidth={2.25} />,
  'Java Servlets': <Java />,
  JDBC: <Unplug strokeWidth={2.25} />,
  MongoDB: <MongoDBIcon />,
  Firebase: <Firebase />,
  MySQL: <MySQL />,
  'Oracle SQL': <Oracle />,
  'OpenAI API': <Icons.openai />,
  'Gemini API': <Gemini />,
  'Claude API': <Anthropic />,
  'Prompt Engineering': <Terminal strokeWidth={2.25} />,
  'AI Agents': <Bot strokeWidth={2.25} />,
  'RAG — Familiar': <FileSearch strokeWidth={2.25} />,
  'LangChain — Basic': <LangChainIcon />,
  Git: <Git />,
  GitHub: <GithubIcon />,
  Postman: <Postman />,
  Figma: <Figma />,
  Vercel: <Vercel />,
  Render: <Render />,
};

const EXTRA_ICON_MAP: Record<string, React.ReactNode> = {
  devpost: <Icons.devpost className="h-5 w-5" aria-hidden="true" />,
  leetcode: <Icons.leetcode className="h-5 w-5" aria-hidden="true" />,
  github: <Icons.github className="h-5 w-5" aria-hidden="true" />,
  google: <Icons.googledev className="h-5 w-5" aria-hidden="true" />,
};

function resumeExists() {
  return existsSync(
    path.join(process.cwd(), 'public', 'shanmukh-sharma-resume.pdf'),
  );
}

export default function Page() {
  const showResume = resumeExists();

  return (
    <div className="relative min-h-[100dvh] w-full selection:bg-primary selection:text-primary-foreground">
      <main className="relative mx-auto my-8 flex min-h-screen max-w-5xl flex-col space-y-16 rounded-xl bg-background px-6 pb-28 pt-8 sm:px-8 sm:pt-10">
        {/* 1. HERO */}
        <section id="hero">
          <div className="mx-auto flex w-full flex-col items-center space-y-5 text-center">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <ThemeAvatar
                name={DATA.name}
                initials={DATA.initials}
                src={DATA.avatarUrl}
                className="size-28 motion-safe:transition-transform motion-safe:hover:scale-105 border border-border shadow-sm md:size-32"
              />
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <div className="space-y-2">
                <h1 className="font-serif text-4xl font-bold sm:text-5xl xl:text-6xl/none">
                  {DATA.name}
                </h1>
                <p className="text-base font-medium sm:text-lg">{DATA.title}</p>
                <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span>{DATA.secondaryTitle}</span>
                  <span className="text-muted-foreground/50">•</span>
                  <span>{DATA.location}<PuneTime /></span>
                </p>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                {DATA.heroDescription}
              </p>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 3.2}>
              <div className="flex h-7 items-center justify-center">
                <AnimatedText />
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 3.5}>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Link href="/recruiter" className={buttonVariants({size:'sm'})}>Recruiter view</Link>
                <PortfolioTools />
                {showResume && (
                  <Link
                    href={DATA.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Shanmukh Sharma resume in a new tab"
                    className={cn(
                      buttonVariants({ variant: 'outline', size: 'sm' }),
                      'gap-2',
                    )}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    View Resume
                  </Link>
                )}
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 3.8}>
              <div className="flex items-center justify-center gap-3 pt-1">
                {Object.entries(DATA.contact.social)
                  .filter(([, s]) => s.navbar)
                  .map(([key, s]) => (
                    <Link
                      key={key}
                      href={s.url}
                      target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
                    >
                      <s.icon className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </BlurFade>
          </div>
        </section>

        {/* 2. SUMMARY */}
        <section id="summary">
          <div className="flex flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <h2 className="font-serif text-xl font-bold">Summary</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 4.5}>
              <p className="max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {DATA.summary}
              </p>
            </BlurFade>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS */}
        <section id="skills">
          <div className="flex flex-col gap-y-5">
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <h2 className="font-serif text-xl font-bold">Technical Skills</h2>
              <p className="text-sm text-muted-foreground">Select a technology to explore a project.</p>
              <StackTree icons={SKILL_ICON_MAP}/>
            </BlurFade>
            <div className="space-y-5">
              {DATA.skillGroups.map((group, groupId) => (
                <BlurFade
                  key={group.title}
                  delay={BLUR_FADE_DELAY * 5.5 + groupId * 0.05}
                >
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-muted-foreground">
                      {group.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                      {group.items.map((skill) => {
                        const icon = SKILL_ICON_MAP[skill];
                        const fallbackInitials = skill
                          .split(/[\s.\-—]+/)
                          .filter(Boolean)
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 3);

                        return (
                          <div
                            key={skill}
                            className="group flex items-center gap-3 rounded-xl border bg-card/40 px-3 py-2 text-sm shadow-sm transition hover:border-primary/60 hover:bg-card/80"
                          >
                            <div
                              aria-hidden="true"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground [&>svg]:h-5 [&>svg]:w-5"
                            >
                              {icon ?? (
                                <span className="text-xs font-semibold uppercase">
                                  {fallbackInitials}
                                </span>
                              )}
                            </div>
                            <span className="font-medium text-foreground">
                              {skill}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* 4. INTERNSHIP EXPERIENCE */}
        <section id="work">
          <div className="flex flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 7}>
              <h2 className="font-serif text-xl font-bold">
                Internship Experience
              </h2>
            </BlurFade>
            {DATA.work.map((work, id) => (
              <BlurFade key={work.company} delay={BLUR_FADE_DELAY * 7.5 + id * 0.05}>
                <ResumeCard
                  logoUrl={work.logoUrl}
                  altText={work.company}
                  title={work.company}
                  subtitle={work.title}
                  href={work.href || undefined}
                  badges={work.badges}
                  period={`${work.start} – ${work.end ?? 'Present'}`}
                  description={work.description}
                  alwaysExpanded
                />
              </BlurFade>
            ))}
          </div>
        </section>

        {/* 5. SELECTED PROJECTS */}
        <section id="projects">
          <div className="flex flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 9}>
              <div className="space-y-2">
                <p className="font-serif text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  My Work
                </p>
                <h2 className="font-serif text-xl font-bold">
                  Selected Projects
                </h2>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Practical AI systems, full-stack products and developer tools
                  I&apos;ve built and documented.
                </p>
              </div>
            </BlurFade>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {studies.slice(0,3).map((project, id) => (
                <BlurFade
                  key={project.title}
                  delay={BLUR_FADE_DELAY * 10 + id * 0.05}
                >
                  <ProjectCard
                    href={'/projects/'+project.slug}
                    title={project.title}
                    subtitle={project.focus}
                    description={project.approach}
                    dates=""
                    tags={project.tags}
                    image={project.image}
                    links={[
                      {type:'Case study',href:'/projects/'+project.slug,icon:<FileText size={13}/>},
                      ...(project.demo?[{type:'Demo',href:project.demo,icon:<Icons.globe className="size-3"/>}]:[]),
                      {type:'Source',href:'https://github.com/0xSHSH/'+project.repo,icon:<GithubLucide size={13}/>}
                    ]}
                  />
                </BlurFade>
              ))}
            </div>
            <div className="flex flex-wrap gap-5 text-sm underline underline-offset-4">
              <Link href="/projects">View all projects →</Link>
              <Link href="/now">Now</Link><Link href="/ask">Ask Shanmukh</Link>
            </div>
          </div>
        </section>

        {/* 6. EDUCATION */}
        <section id="education">
          <div className="flex flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 11}>
              <h2 className="font-serif text-xl font-bold">Education</h2>
            </BlurFade>
            {DATA.education.map((education, id) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 11.5 + id * 0.05}
              >
                <ResumeCard
                  href={education.href}
                  logoUrl={education.logoUrl}
                  altText={education.school}
                  title={education.school}
                  subtitle={education.degree}
                  period={education.period}
                />
              </BlurFade>
            ))}
          </div>
        </section>

        {/* 7. CERTIFICATIONS */}
        {DATA.sections.certifications && DATA.certifications.length > 0 && (
          <section id="certifications">
            <div className="flex flex-col gap-y-4">
              <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
                <h2 className="font-serif text-xl font-bold">Certifications</h2>
              </BlurFade>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DATA.certifications.map((cert, id) => (
                  <BlurFade
                    key={cert.name}
                    delay={BLUR_FADE_DELAY * 13 + id * 0.05}
                  >
                    <Link
                      href={cert.url || cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${cert.name} certificate in a new tab`}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card/40 transition hover:border-primary/60 hover:bg-card/80"
                    >
                      <div className="relative aspect-video w-full overflow-hidden border-b bg-muted">
                        <Image
                          src={cert.image}
                          alt={`${cert.name} certificate issued by ${cert.issuer}`}
                          fill
                          className="object-contain p-2"
                          sizes="(max-width: 640px) 100vw, 400px"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="text-sm font-semibold leading-snug">
                          {cert.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {cert.issuer}
                          {cert.date ? ` · ${cert.date}` : ''}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 group-hover:underline">
                          View Certificate
                        </span>
                      </div>
                    </Link>
                  </BlurFade>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 8. EXTRACURRICULAR ACTIVITIES */}
        <section id="extracurricular">
          <div className="flex flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 13.5}>
              <h2 className="font-serif text-xl font-bold">
                Extracurricular Activities
              </h2>
            </BlurFade>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DATA.extracurricular.map((item, id) => (
                <BlurFade
                  key={item.title}
                  delay={BLUR_FADE_DELAY * 14 + id * 0.05}
                >
                  <div className="flex h-full flex-col gap-3 rounded-xl border bg-card/40 p-4 transition hover:border-primary/60 hover:bg-card/80">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground"
                      >
                        {EXTRA_ICON_MAP[item.icon]}
                      </div>
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                    </div>
                    <p className="flex-1 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.button}
                      className={cn(
                        buttonVariants({ variant: 'outline', size: 'sm' }),
                        'w-fit gap-2',
                      )}
                    >
                      {item.button}
                    </Link>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* 9. GITHUB ACTIVITY */}
        <section id="github-activity">
          <BlurFade delay={BLUR_FADE_DELAY * 15}>
            <Github />
            <div className="mt-8 space-y-3">
              <h2 className="font-serif text-xl font-bold">Merged open-source contributions</h2>
              {contributions.map(([org,title,url])=><a key={url} href={url} className="block border-b pb-3 text-sm hover:underline"><span className="text-muted-foreground">{org} · </span>{title} ↗</a>)}
            </div>
          </BlurFade>
        </section>

        {/* 10. GET IN TOUCH */}
        <section id="contact">
          <div className="flex w-full flex-col items-center gap-5 text-center">
            <BlurFade delay={BLUR_FADE_DELAY * 16}>
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground px-3 py-1 font-serif text-sm text-background">
                  Contact
                </div>
                <h2 className="font-serif text-3xl font-bold sm:text-4xl">
                  Get in Touch
                </h2>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 16.5}>
              <p className="mx-auto max-w-[600px] text-sm text-muted-foreground sm:text-base">
                {DATA.contactText}
              </p>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 17}>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={`mailto:${DATA.contact.email}`}
                  className={cn(
                    buttonVariants({ variant: 'default', size: 'sm' }),
                    'gap-2',
                  )}
                  aria-label="Email Shanmukh Sharma"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </Link>
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'sm' }),
                    'gap-2',
                  )}
                  aria-label="Shanmukh Sharma on LinkedIn"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </Link>
                <Link
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'sm' }),
                    'gap-2',
                  )}
                  aria-label="Shanmukh Sharma on GitHub"
                >
                  <GithubLucide className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </Link>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 17.5}>
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <span>Also on</span>
                <Link
                  href={DATA.contact.social.Devpost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shanmukh Sharma on Devpost"
                  className="underline underline-offset-2 hover:text-foreground focus-visible:text-foreground"
                >
                  Devpost
                </Link>
                <span className="text-muted-foreground/50">•</span>
                <Link
                  href={DATA.contact.social.GoogleDev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shanmukh Sharma Google Developer Profile"
                  className="underline underline-offset-2 hover:text-foreground focus-visible:text-foreground"
                >
                  Google Developer Profile
                </Link>
                <span className="text-muted-foreground/50">•</span>
                <Link
                  href={DATA.contact.social.X.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shanmukh Sharma on X"
                  className="underline underline-offset-2 hover:text-foreground focus-visible:text-foreground"
                >
                  X
                </Link>
              </div>
            </BlurFade>
          </div>
          <aside aria-label="Support my work" className="my-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5">
            <div className="max-w-sm">
              <h3 className="font-serif text-2xl">Support my work</h3>
              <p className="mt-1 text-sm text-muted-foreground">If one of my tools saved you time, a coffee helps me keep it running.</p>
            </div>
            <a href="https://buymeacoffee.com/shanmukhsharma" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#ffdd00] px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#ffe75c] focus-visible:outline-offset-4">
              <span aria-hidden="true">☕</span> Buy me a coffee
            </a>
          </aside>
          <div className="text-center"><Link href="/guestbook" className="text-sm underline underline-offset-4">Guestbook</Link><Share/></div>
        </section>
      </main>
    </div>
  );
}
