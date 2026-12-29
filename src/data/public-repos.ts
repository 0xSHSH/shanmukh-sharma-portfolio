export type Repo = {name:string; focus:string; tags:string[]; fork?:boolean}
const catalog:Repo[]=[
 {
  "name": "nexus-trade",
  "focus": "AI market intelligence and trade research",
  "tags": [
   "AI",
   "Web"
  ]
 },
 {
  "name": "goGreenBox",
  "focus": "Explore the goGreenBox repository",
  "tags": []
 },
 {
  "name": "toolindex",
  "focus": "A directory of tools with direct links",
  "tags": [
   "Web",
   "Tools"
  ]
 },
 {
  "name": "0xSHSH",
  "focus": "My GitHub profile and selected work",
  "tags": [
   "Community"
  ]
 },
 {
  "name": "peernest",
  "focus": "Transfer files between browsers with a single-use code",
  "tags": [
   "Web",
   "Tools"
  ]
 },
 {
  "name": "turbo-robot",
  "focus": "A community collection open to contributions",
  "tags": [
   "Community"
  ]
 },
 {
  "name": "clipharbor",
  "focus": "Record Linux desktops and export clips or GIFs",
  "tags": [
   "Tools",
   "Linux"
  ]
 },
 {
  "name": "yt-downloader",
  "focus": "A desktop video downloader",
  "tags": [
   "Tools"
  ]
 },
 {
  "name": "ShadowAI",
  "focus": "Privacy-first security screening workspace",
  "tags": [
   "AI",
   "Security"
  ]
 },
 {
  "name": "pixelnest",
  "focus": "Compare grayscale edits in a JavaFX photo editor",
  "tags": [
   "Java",
   "Tools"
  ]
 },
 {
  "name": "daily-code",
  "focus": "Coding workspace with a Docker setup",
  "tags": [
   "Tools"
  ]
 },
 {
  "name": "snippetloom",
  "focus": "Generate and edit code snippets with Gemini",
  "tags": [
   "AI",
   "Tools"
  ]
 },
 {
  "name": "baseball-fan-hub",
  "focus": "DiamondPulse tracks baseball games inning by inning",
  "tags": [
   "Web",
   "Sports"
  ]
 },
 {
  "name": "volttrail",
  "focus": "Plan electric scooter trips offline",
  "tags": [
   "Android"
  ]
 },
 {
  "name": "CreativeOS",
  "focus": "Turn a brief into editable scenes, posters and music",
  "tags": [
   "Web",
   "Creative"
  ]
 },
 {
  "name": "AI",
  "focus": "Explore the AI repository",
  "tags": [
   "AI"
  ]
 },
 {
  "name": "framebloom",
  "focus": "Plan and render video scenes from a prompt",
  "tags": [
   "AI",
   "Creative"
  ]
 },
 {
  "name": "Observal",
  "focus": "Publish and monitor reusable coding agent configurations",
  "tags": [
   "AI",
   "Tools"
  ]
 },
 {
  "name": "shanmukh-sharma-portfolio",
  "focus": "Source code for this portfolio",
  "tags": [
   "Web",
   "TypeScript"
  ]
 },
 {
  "name": "open-source-programs",
  "focus": "Find open-source mentorships and internships",
  "tags": [
   "Community",
   "Web"
  ]
 },
 {
  "name": "leetcode-daily",
  "focus": "Daily LeetCode practice",
  "tags": [
   "Practice"
  ]
 },
 {
  "name": "threadtide",
  "focus": "Compare posting times across Reddit communities",
  "tags": [
   "Web"
  ]
 },
 {
  "name": "RandomPass",
  "focus": "Generate passwords and PINs offline",
  "tags": [
   "Web",
   "Tools"
  ]
 },
 {
  "name": "callora",
  "focus": "Connect AI calling agents to an Android phone",
  "tags": [
   "AI",
   "Android"
  ]
 },
 {
  "name": "asam",
  "focus": "Monitor and manage Ethereum smart accounts",
  "tags": [
   "Rust",
   "Tools"
  ]
 },
 {
  "name": "sonacove",
  "focus": "Route Mac audio and mix tracks in the browser",
  "tags": [
   "Web",
   "Audio"
  ]
 },
 {
  "name": "velastream",
  "focus": "Peer-to-peer video playback on Android",
  "tags": [
   "Android"
  ]
 }
]

export async function publicRepos():Promise<Repo[]> {
  const all:Repo[]=[]
  try {
    for(let page=1; ;page++){
      const res=await fetch('https://api.github.com/users/0xSHSH/repos?type=owner&per_page=100&page='+page,{
        next:{revalidate:3600},signal:AbortSignal.timeout(5000)
      })
      if(!res.ok) throw new Error('GitHub unavailable')
      const rows=await res.json()
      for(const row of rows){
        if(row.private!==false || row.owner.login.toLowerCase()!=='0xshsh') continue
        const entry=catalog.find(r=>r.name===row.name)
        const tags=new Set<string>(entry?.tags || [])
        if(row.language) tags.add(row.language)
        all.push({name:row.name,focus:entry?.focus || row.description || 'Explore this repository on GitHub',tags:Array.from(tags),fork:Boolean(row.fork)})
      }
      if(rows.length<100) break
    }
    if(all.length) return all
  } catch { /* Use the verified public directory during outages. */ }
  return catalog
}