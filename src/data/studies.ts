export type Study = {
  slug: string
  title: string
  focus: string
  challenge: string
  approach: string
  check: string
  tags: string[]
  repo: string
  demo?: string
  image?: string
}

export const studies: Study[] = [
  {
    slug: 'pylib', title: 'PyLib Interactive', focus: 'A Python playground that runs in a browser',
    challenge: 'A beginner should be able to change a line of Python before installing a toolchain. The collection also includes desktop scripts that need local files or a GUI.',
    approach: 'A build step turns the standalone programs into a searchable catalog. A Web Worker runs Pyodide so a long loop can be stopped without freezing the editor. The 26 legacy scripts stay in a separate reference section.',
    check: 'Open the cellular automaton and change the rule from 90 to 110. The browser suite also replays the default input of all 336 new programs against their expected outputs.',
    tags: ['Python','Web','Pyodide','JavaScript'], repo:'PyLibProjects',demo:'https://0xshsh.github.io/PyLibProjects/',image:'/projects/pylib.webp',
  },
  {
    slug:'talentgraph',title:'TalentGraph',focus:'Explainable candidate ranking',
    challenge:'A shortlist is hard to review when a score hides the evidence that produced it.',
    approach:'A deterministic Python scoring pipeline combines project evidence and profile consistency checks. The dashboard exposes candidate-level reasoning so a reviewer can inspect the ranking.',
    check:'Choose a candidate and compare the stated evidence with the explanation. Treat the rank as a review aid, and examine missing evidence before making a decision.',
    tags:['AI','Python','FastAPI','Next.js'],repo:'redrob-talentgraph-ai',demo:'https://redrob-talentgraph-ai.vercel.app',image:'/projects/talentgraph-project.png'
  },
  {
    slug:'replyforge',title:'ReplyForge',focus:'A support widget backed by a single Rust executable',
    challenge:'Small teams need to see which customer questions their help pages leave unanswered.',
    approach:'A Rust service hosts the dashboard and the embedded widget. SQLite keeps the knowledge base and conversations together. The local search path works without a model key.',
    check:'Try a question outside the indexed material, review it in the dashboard, then add a better help page. The deployment needs persistent storage.',
    tags:['Rust','SQLite','Web'],repo:'replyforge',image:'/projects/replyforge.webp'
  },
  {
    slug:'agentfleet',title:'AgentFleet',focus:'A self-hosted workspace for AI teams',
    challenge:'Work can disappear between agents when a user only sees the final response.',
    approach:'A shared workspace connects a Python service to Hermes. It puts the brief, handoffs and cost information in the same workflow so the operator can steer the task.',
    check:'Trace a handoff from the original brief to the next specialist. A live run needs a configured agent environment.',
    tags:['AI','Python','Agents'],repo:'agentfleet',image:'/projects/agentfleet.webp'
  },
  {
    slug:'pairleaf',title:'Pairleaf',focus:'A local bridge between macOS and Android',
    challenge:'Moving a file or a snippet between a phone and a laptop should not require a cloud account.',
    approach:'A Mac menu, a browser inbox served locally and an Android helper support device-to-device workflows.',
    check:'Start with a small text transfer and verify the destination before granting optional notification or SMS permissions.',
    tags:['Android','macOS','Tools'],repo:'pairleaf',image:'/projects/pairleaf.webp'
  },
  {
    slug:'lanefuse',title:'LaneFuse',focus:'A Windows download manager for two networks',
    challenge:'An extra connection can cost mobile data without saving much time.',
    approach:'The transfer planner estimates the trade-off before a download. Supported transfers can split across Wi-Fi and tethering.',
    check:'Compare a single-link transfer with the same file on both links. Gains depend on server support, link speeds and the data budget.',
    tags:['Python','Windows','Tools'],repo:'lanefuse',image:'/projects/lanefuse.webp'
  },
  {
    slug:'handbook',title:'AI Engineer Handbook',focus:'Production engineering lessons with runnable experiments',
    challenge:'Reading about inference costs is easier than choosing which requests can use a smaller model.',
    approach:'A static reader turns Markdown into a searchable library. A local simulator connects routing, caching and token budgets to an illustrative quality score.',
    check:'Try routing 80% of the sample traffic to the smaller model. The simulated bill falls from $3,000 to $760. Validate quality on real examples before using this strategy.',
    tags:['AI','Python','Web'],repo:'ai-engineer-handbook',image:'/projects/handbook.webp'
  },
  {
    slug:'aether',title:'Aether Studio',focus:'An interactive dither playground',
    challenge:'A procedural surface can look very different as its geometry, lighting and pixel size change together.',
    approach:'Three.js draws a displaced mesh and a fragment shader compares local light against a Bayer matrix. The inspector updates shader uniforms in the browser.',
    check:'Pause a knot, change the dither size and export a PNG. The exported frame contains the canvas alone.',
    tags:['Web','WebGL','TypeScript'],repo:'aether-ai',image:'/projects/aether.webp'
  },
  {
    slug:'algoviz',title:'AlgoViz',focus:'A step-by-step algorithm visualizer',
    challenge:'Two algorithms can return the same result after very different amounts of work.',
    approach:'The interface represents operations as steps. A learner can revisit a swap, follow a search window or trace a path through a graph.',
    check:'Compare two sorting algorithms on the same nearly sorted input and inspect the operations that differ.',
    tags:['Web','TypeScript','Next.js'],repo:'AlgoViz',demo:'https://algoviz777.vercel.app',image:'/projects/algoviz-project.png'
  },
  {
    slug:'threat-detection',title:'Network Threat Detection',focus:'Interpreting unusual network activity',
    challenge:'Operators need context for flagged network records to prioritize review.',
    approach:'The project combines classification, anomaly detection and clustering with feature explanations.',
    check:'Review the features behind an alert and compare false positives across classes before choosing a threshold.',
    tags:['AI','Python','Scikit-learn'],repo:'threat-detection-system',image:'/projects/threat-detection-project.png'
  },
  {
    slug:'fintech',title:'FinTech Nexus',focus:'An account and transaction sandbox',
    challenge:'Exploring transaction flows should never put real funds at risk.',
    approach:'A React dashboard connects to an Express service and MongoDB for simulated balances, transfers and portfolio views.',
    check:'Follow a simulated transaction through the history and compare balances. All funds are fictional.',
    tags:['Web','React','MongoDB'],repo:'FinTech-Nexus',demo:'https://fin-tech-nexus.vercel.app',image:'/projects/fintech-nexus-project.png'
  },
  {
    slug:'javamail',title:'JavaMail',focus:'A multi-user mailbox for one installation',
    challenge:'Read state, drafts and folders must stay separate for each account.',
    approach:'The browser interface uses a Node function and PostgreSQL to handle messages between registered users.',
    check:'Open two browser profiles, send an internal message and compare read states. External SMTP delivery is outside the scope.',
    tags:['Web','Node.js','PostgreSQL'],repo:'JavaMail',demo:'https://java-mail.vercel.app',image:'/projects/javamail-project.png'
  }
]

export const contributions = [
  ['OpenRootdev / toolindex','Listed Open Source Programs','https://github.com/OpenRootdev/toolindex/pull/523'],
  ['AgenticResourceRegistry','Added end-to-end tests for CLI doctor commands','https://github.com/AgenticResourceRegistry/AgenticResourceRegistry/pull/1018'],
  ['Hacktoberfest 2025','Contributed Java solutions for N-Queens and N-Knights','https://github.com/DhanushNehru/Hacktoberfest2025/pull/305']
]
