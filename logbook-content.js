/* Read view (logbook) content per card. Left page: role/type/dates/place + summary. Right page: resume bullets.
   Facts only from: Resume October MASTER resume (.pptx, the base for every bullet) + resume-source-notes.md, videos/TIMELINE.md,
   Kognitiv Final/Founder/CONTEXT.md. v5 2026-11-22: rewritten from the MASTER resume for recruiters (owned / scale / result / transferable skill);
   still no CU trays, no VBA or Power BI; British spelling. Previous version: logbook-content.js.bak-before-recruiter. */
window.LOGBOOK = {
  kognitiv: {
    role: 'Founder',
    type: 'AI edtech',
    dates: 'Oct 2026 – now',
    place: 'Darmstadt, Germany',
    summary: 'My AI study app for Cambridge O and A Level students. I founded it and lead the product, the content and the launch with a co-founder and a developer.',
    bullets: [
      'Founded Kognitiv and took it <b>from idea to a live product</b>: <b>19 courses</b> across O and A Level, built on <b>2,800+ official past papers</b> and <b>250+ lessons</b>.',
      'Lead a small team (a <b>co-founder</b> and a <b>developer</b>), owning product direction, roadmap, priorities and the launch plan.',
      'Built the content pipeline with <b>AI agents in Claude Code</b>: every piece gets a second AI check and my own review before it ships, so a small team works at the scale of a large one.',
      'Own go-to-market: a <b>Pakistan-first launch</b>, pricing and competitor research, and building in public on <b>LinkedIn, TikTok and Instagram</b>.',
      'Built on <b>five years of teaching 25+ students</b>, so the product follows how students actually prepare for exams.'
    ]
  },
  cu: {
    role: 'Founders Associate',
    type: 'Climate-tech startup',
    dates: 'May 2025 – now',
    place: 'Mannheim, Germany',
    summary: 'A Mannheim climate-tech startup replacing single-use food packaging with reusable cups. I work with a lean founding team across fundraising, sales and operations.',
    bullets: [
      'Own the <b>fundraising pipeline</b> across VCs, angels, family offices and accelerators, and built the tracking system the team uses to manage outreach, engagement and deal progress.',
      'Co-developed the <b>investor pitch deck</b>, <b>scenario-based financial model</b> and <b>data room</b>, turning unit economics, growth assumptions and operating plans into investor-ready material.',
      'Built an end-to-end <b>AI outbound engine</b> in <b>Claude Code</b> with <b>Clay, Firecrawl and lemlist</b> (sourcing, enrichment, campaigns, tracking), cutting research from <b>about a day to about 20 minutes per brand</b>, with a person approving every stage.',
      'Ran market, competitor and partner research, including <b>store visits in Darmstadt, Frankfurt and Mannheim</b>, to prioritise segments and shape go-to-market decisions.',
      'Automated internal workflows across research, social media and operations with <b>Claude and n8n</b>.',
      'Turn <b>pilot results</b> into stakeholder reports for packaging managers.'
    ]
  },
  boost: {
    role: 'Consultant',
    type: 'Consultancy',
    dates: 'Jun 2023 – Apr 2025',
    place: 'Remote · UK',
    summary: 'A UK advisory firm that places consultants on government and investment work in the Gulf. My consulting school: a government programme, venture firms and startups, often at the same time.',
    bullets: [
      'Ran client engagements in parallel: a <b>Saudi government programme</b> (AlUla), a <b>VC fund</b> (Australian Gulf Capital) and a <b>venture studio</b> (ROOTS).',
      'Developed <b>8 investment theses</b> for ROOTS Venture Studio (Dec 2023 – Aug 2024), evaluating early-stage ventures on market size, business model, scalability, impact potential and risk.',
      'Built investment memos, pitch materials and financial models for early-stage startups, turning rough ideas into <b>investor-ready business cases</b>.',
      'Wrote a <b>technology proposal</b> for the Saudi aviation sector.',
      'Produced pitch decks, financial and revenue models, strategy and market research across <b>~16 case studies</b> in climate, deep tech, mobility and AI.'
    ]
  },
  agc: {
    role: 'Investment Analyst',
    type: 'Venture capital',
    dates: 'Aug 2024 – Apr 2025',
    place: 'Remote · via Boost Consulting (UK)',
    summary: 'A VC investing across the Middle East and Australia, pre-seed to Series B. I worked on both sides of the fund: the deals for the investment committee, and the fund itself.',
    bullets: [
      'Evaluated <b>pre-seed to Series B</b> startups across AI, deep tech, fintech, blockchain and climate, assessing markets, business models, traction, teams, unit economics and investment risk.',
      'Built investment memos, financial models, valuation analyses, cap tables and scenario cases for the investment committee, supporting <b>10+ opportunities</b> and <b>€12M+</b> in technology investments.',
      'Ran market mapping, competitive benchmarking, <b>comparable-deal research</b> and sector analysis, turning complex research into clear investment theses and partner-ready decision material.',
      'Structured the <b>LP fundraising materials</b> and supported fund setup, coordinating documentation, legal inputs and operating requirements to bring the fund to <b>operational readiness</b>.'
    ]
  },
  alula: {
    role: 'Project Manager',
    type: 'Saudi government',
    dates: 'Nov 2023 – Mar 2025',
    place: 'Remote · via Boost Consulting (UK)',
    summary: 'AlUla is a Saudi desert region opening to tourism, so 1,000+ government services had to go digital. I took over the stalled programme with one colleague, under the senior project manager.',
    bullets: [
      'Took ownership of a <b>stalled</b> government digitisation programme, driving scope, strategy, timelines and roadmap for <b>1,000+ public services</b> across <b>5 ministries</b>.',
      'Re-planned when the delivery target was pulled forward from <b>2028 to 2026</b>; <b>Milestone 1</b> landed on schedule.',
      'Created the programme’s operating structure: a <b>master delivery tracker</b>, milestone cadence and <b>escalation logic</b>, giving leadership one view of where every workstream stood.',
      'Led product and process development for individual services such as building and restaurant permits, writing process blueprints and <b>PRDs</b>, refining requirements, prioritising backlogs and preparing launches.',
      'Coordinated government, product, technical and consulting stakeholders, turning ambiguous requirements and blockers into <b>clear next steps</b>.',
      'Produced <b>100+ executive decks</b> and decision materials, aligning leadership on progress, risks, scope and key decisions, and ran intern training sessions.'
    ]
  },
  foodpanda: {
    role: 'Product Intern',
    type: 'Delivery Hero',
    dates: 'Jun – Aug 2022',
    place: 'Karachi, Pakistan',
    summary: 'A summer product internship at Foodpanda (Delivery Hero). My first growth work: getting restaurants seen in the app and pitching big consumer brands.',
    bullets: [
      'Increased in-app restaurant visibility by <b>17%</b> through targeted growth campaigns and strategic partnerships.',
      'Built pitch decks and marketing materials for collaborations with <b>P&G</b> and <b>Unilever</b> on new product development and market expansion.'
    ]
  },
  hbl: {
    role: 'Product Intern · Project lead',
    type: 'Bank · HBL Konnect',
    dates: '2023 · final semester of my BSc (5 months)',
    place: 'Pakistan · IBA experiential learning programme',
    summary: 'A five-month product research project on HBL Konnect, the bank’s app and shop-based money-transfer service. I led a team of four to find out what users and shopkeepers really thought.',
    bullets: [
      'Led a <b>team of four</b> through a five-month product research project on HBL Konnect, run with IBA.',
      'Ran the research end to end: a <b>200-response survey</b>, about <b>30 interviews</b> with users and shopkeepers, and <b>5 focus groups</b>.',
      'Turned the findings into a <b>report and analysis</b> for HBL on pricing against competitors, app reliability, and users confusing HBL Konnect with the bank’s main app.'
    ]
  }
};
