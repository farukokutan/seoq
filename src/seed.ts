import type { Payload } from 'payload'

function makeRichText(blocks: Array<{ type: 'p' | 'h2' | 'h3' | 'quote' | 'ul' | 'code'; text?: string; items?: string[] }>) {
  const children = blocks.map((b) => {
    if (b.type === 'h2' || b.type === 'h3') {
      return {
        type: 'heading',
        tag: b.type,
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: [{ type: 'text', text: b.text || '', format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
      }
    }
    if (b.type === 'quote') {
      return {
        type: 'quote',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: [{ type: 'text', text: b.text || '', format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
      }
    }
    if (b.type === 'ul') {
      return {
        type: 'list',
        listType: 'bullet',
        tag: 'ul',
        start: 1,
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: (b.items || []).map((item, idx) => ({
          type: 'listitem',
          value: idx + 1,
          format: '' as const,
          indent: 0,
          version: 1,
          direction: 'ltr' as const,
          children: [{ type: 'text', text: item, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
        })),
      }
    }
    if (b.type === 'code') {
      return {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: [{ type: 'text', text: b.text || '', format: 16, detail: 0, mode: 'normal', style: '', version: 1 }],
      }
    }
    return {
      type: 'paragraph',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: [{ type: 'text', text: b.text || '', format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    }
  })

  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children,
    },
  }
}

export async function seedIfEmpty(payload: Payload) {
  if (process.env.AUTO_SEED === 'false') return

  // 1. Seed Agents
  const existingAgents = await payload.count({ collection: 'agents' })
  if (existingAgents.totalDocs === 0) {
    const agents = [
      { slug: 'seo', name: 'SEO Agent', category: 'search', iconKey: 'SEO', badge: 'Search Core', cadence: 'Every 6h', deliverable: 'Cluster brief + metadata patch', description: 'Monitors SERP volatility, detects keyword gaps, builds topical clusters, and drafts rank-ready page blueprints continuously.', capabilities: [{ text: 'Daily keyword gap & cannibalization audits' }, { text: 'Internal link graph optimization' }, { text: 'Direct Google Search Console sync' }] },
      { slug: 'geo', name: 'GEO Agent', category: 'search', iconKey: 'GEO', badge: 'AI Visibility', cadence: 'Continuous', deliverable: 'Citation lift report + schema', description: 'Optimizes your brand entities so generative engines like ChatGPT, Gemini, Perplexity, and Claude cite you first.', capabilities: [{ text: 'Multi-model citation tracking' }, { text: 'Entity salience & source authority scoring' }, { text: 'Hallucination & attribution alerts' }] },
      { slug: 'aeo', name: 'AEO Agent', category: 'search', iconKey: 'AEO', badge: 'Answer Engine', cadence: 'Every 12h', deliverable: 'Answer blocks + structured data', description: 'Structures answers, definitions, and comparison blocks to capture zero-click snippets and direct AI answer boxes.', capabilities: [{ text: 'Question-tree extraction from live SERPs' }, { text: 'Featured snippet & PAA formatting' }, { text: 'JSON-LD FAQ & HowTo generation' }] },
      { slug: 'aio', name: 'AIO Agent', category: 'search', iconKey: 'AIO', badge: 'AI Overviews', cadence: 'Daily', deliverable: 'Overview trigger matrix', description: 'Tracks Google AI Overview triggers across high-intent queries and tailors concise, fact-grounded content sections.', capabilities: [{ text: 'AI Overview presence tracking' }, { text: 'Source-quote readability tuning' }, { text: 'Competitor share-of-voice diffing' }] },
      { slug: 'writer', name: 'Writer Agent', category: 'content', iconKey: 'Writer', badge: 'Editorial', cadence: 'On demand', deliverable: 'Publish-ready draft & HTML', description: 'Drafts long-form, citation-backed articles calibrated to your exact brand voice with built-in fact verification.', capabilities: [{ text: 'Brand tone & terminology lock' }, { text: 'Zero-hallucination source grounding' }, { text: 'One-click push to WordPress / Webflow / Sanity' }] },
      { slug: 'coding', name: 'Coding Agent', category: 'technical', iconKey: 'Coding', badge: 'Technical SEO', cadence: 'Per deploy', deliverable: 'Ready-to-merge GitHub PR', description: 'Audits Core Web Vitals, crawl depth, canonical chains, robots.txt, and ships clean technical SEO fixes via PRs.', capabilities: [{ text: 'Automated schema & sitemap PRs' }, { text: 'Broken link & redirect loop remediation' }, { text: 'JS rendering & indexability checks' }] },
      { slug: 'reddit', name: 'Reddit Agent', category: 'social', iconKey: 'Reddit', badge: 'Community', cadence: 'Continuous', deliverable: 'Scored threads + draft replies', description: 'Discovers high-intent threads referencing your category and drafts authentic, non-spammy replies that earn citations.', capabilities: [{ text: 'Real-time subreddit intent scoring' }, { text: 'Brand mention & sentiment monitoring' }, { text: 'Human-in-the-loop reply queue' }] },
      { slug: 'x', name: 'X Agent', category: 'social', iconKey: 'X', badge: 'Real-Time', cadence: 'Every 15m', deliverable: 'Signal digest + thread drafts', description: 'Tracks breaking search signals and industry discourse on X, turning emerging topics into timely threads and angles.', capabilities: [{ text: 'Velocity alerts on niche keywords' }, { text: 'Thread drafting from published blog posts' }, { text: 'Entity graph signal ingestion' }] },
      { slug: 'linkedin', name: 'LinkedIn Agent', category: 'social', iconKey: 'LinkedIn', badge: 'B2B Distribution', cadence: 'Daily', deliverable: 'Post series + carousel outline', description: 'Transforms technical research and product changelogs into high-signal founder and brand posts for B2B buyers.', capabilities: [{ text: 'Hook & narrative structure testing' }, { text: 'Repurposing from articles & case studies' }, { text: 'Editorial calendar orchestration' }] },
      { slug: 'influencer', name: 'Influencer Agent', category: 'social', iconKey: 'Influencer', badge: 'Creator Ops', cadence: 'Weekly', deliverable: 'Vetted creator shortlist', description: 'Maps niche creators, newsletter writers, and reviewers driving AI-cited mentions across YouTube, Substack, and X.', capabilities: [{ text: 'Relevance & authority vetting' }, { text: 'Overlap analysis with citing domains' }, { text: 'Personalized outreach brief generator' }] },
      { slug: 'ugc', name: 'UGC Video Agent', category: 'content', iconKey: 'UGC Video', badge: 'Short-Form', cadence: 'Weekly', deliverable: 'Script brief + caption bundle', description: 'Generates structured shot lists, hooks, and script briefs optimized for YouTube Shorts, TikTok, and search discovery.', capabilities: [{ text: 'Hook retention script templates' }, { text: 'Transcript keyword alignment' }, { text: 'Cross-platform caption packs' }] },
      { slug: 'github', name: 'Docs & Repo Agent', category: 'technical', iconKey: 'GitHub', badge: 'DevRel', cadence: 'Per release', deliverable: 'Updated docs + changelog post', description: 'Keeps documentation, READMEs, changelogs, and open-source repos indexed cleanly across developer and AI search.', capabilities: [{ text: 'README & docs semantic enrichment' }, { text: 'Release note to blog conversion' }, { text: 'API reference schema checks' }] },
    ] as const

    for (let i = 0; i < agents.length; i++) {
      await payload.create({
        collection: 'agents',
        data: { ...agents[i], capabilities: [...agents[i].capabilities], sortOrder: i + 1 },
      })
    }
  }

  // 2. Seed Integrations (all 37 home icons + CMS platforms)
  const existingIntegrations = await payload.count({ collection: 'integrations' })
  if (existingIntegrations.totalDocs === 0) {
    const integrations = [
      { name: 'Google', category: 'search', status: 'Live', iconKey: 'Google', showOnHome: true, description: 'Organic rankings, SERP features, and AI Overview surface tracking.' },
      { name: 'Gemini', category: 'ai', status: 'Live', iconKey: 'Gemini', showOnHome: true, description: 'Google Gemini citation share, prompt testing, and entity grounding.' },
      { name: 'ChatGPT', category: 'ai', status: 'Live', iconKey: 'ChatGPT', showOnHome: true, description: 'OpenAI search & browse citation tracking across buyer prompts.' },
      { name: 'Claude', category: 'ai', status: 'Live', iconKey: 'Claude', showOnHome: true, description: 'Anthropic model recall checks and factual brand consistency.' },
      { name: 'Perplexity', category: 'ai', status: 'Live', iconKey: 'Perplexity', showOnHome: true, description: 'Real-time footnote citations and source domain benchmarking.' },
      { name: 'DeepSeek', category: 'ai', status: 'Live', iconKey: 'DeepSeek', showOnHome: true, description: 'Cross-model visibility checks for technical and global queries.' },
      { name: 'Copilot', category: 'ai', status: 'Live', iconKey: 'Copilot', showOnHome: true, description: 'Microsoft Copilot answer citations and Bing reference sync.' },
      { name: 'Mistral', category: 'ai', status: 'Beta', iconKey: 'Mistral', showOnHome: true, description: 'European open-weight LLM recall and brand mention coverage.' },
      { name: 'Bing', category: 'search', status: 'Live', iconKey: 'Bing', showOnHome: true, description: 'Webmaster indexing signals and Copilot grounding visibility.' },
      { name: 'Yandex', category: 'search', status: 'Live', iconKey: 'Yandex', showOnHome: true, description: 'Regional search monitoring and technical crawl parity.' },
      { name: 'Brave', category: 'search', status: 'Live', iconKey: 'Brave', showOnHome: true, description: 'Independent index citations and privacy-first search snapshots.' },
      { name: 'DuckDuckGo', category: 'search', status: 'Live', iconKey: 'DuckDuckGo', showOnHome: true, description: 'Instant answer presence and organic position monitoring.' },
      { name: 'Yahoo', category: 'search', status: 'Live', iconKey: 'Yahoo', showOnHome: true, description: 'Legacy search coverage and brand query verification.' },
      { name: 'Wikipedia', category: 'social', status: 'Live', iconKey: 'Wikipedia', showOnHome: true, description: 'Knowledge graph entity alignment and reference health checks.' },
      { name: 'Quora', category: 'social', status: 'Live', iconKey: 'Quora', showOnHome: true, description: 'High-authority Q&A thread discovery for answer engine pickup.' },
      { name: 'Reddit', category: 'social', status: 'Live', iconKey: 'Reddit', showOnHome: true, description: 'Subreddit intent monitoring and grounded draft reply workflows.' },
      { name: 'Medium', category: 'social', status: 'Live', iconKey: 'Medium', showOnHome: true, description: 'Cross-posting syndication with canonical protection rules.' },
      { name: 'Substack', category: 'social', status: 'Live', iconKey: 'Substack', showOnHome: true, description: 'Newsletter archive tracking and creator citation mapping.' },
      { name: 'GitHub', category: 'dev', status: 'Live', iconKey: 'GitHub', showOnHome: true, description: 'Automated technical SEO PRs, docs indexing, and changelog sync.' },
      { name: 'Hugging Face', category: 'ai', status: 'Beta', iconKey: 'Hugging Face', showOnHome: true, description: 'Model card, dataset, and open benchmark citation indexing.' },
      { name: 'Tumblr', category: 'social', status: 'Live', iconKey: 'Tumblr', showOnHome: true, description: 'Secondary entity footprint and micro-blog distribution.' },
      { name: 'Pinterest', category: 'social', status: 'Live', iconKey: 'Pinterest', showOnHome: true, description: 'Visual search discovery tags and product pin indexing.' },
      { name: 'X', category: 'social', status: 'Live', iconKey: 'X', showOnHome: true, description: 'Real-time signal velocity, trending entities, and thread drafting.' },
      { name: 'YouTube', category: 'social', status: 'Live', iconKey: 'YouTube', showOnHome: true, description: 'Video transcript keyword extraction and AI citation tracking.' },
      { name: 'LinkedIn', category: 'social', status: 'Live', iconKey: 'LinkedIn', showOnHome: true, description: 'B2B thought-leadership publishing and founder voice sync.' },
      { name: 'TikTok', category: 'social', status: 'Beta', iconKey: 'TikTok', showOnHome: true, description: 'Search-first short-form topic tracking and script briefs.' },
      { name: 'Meta', category: 'social', status: 'Beta', iconKey: 'Meta', showOnHome: true, description: 'Cross-channel brand mention and discovery alignment.' },
      { name: 'Discord', category: 'social', status: 'Beta', iconKey: 'Discord', showOnHome: true, description: 'Community FAQ capture and searchable docs feedback loops.' },
      { name: 'Telegram', category: 'social', status: 'Beta', iconKey: 'Telegram', showOnHome: true, description: 'Channel broadcast sync and real-time alert delivery.' },
      { name: 'SEO', category: 'cms', status: 'Live', iconKey: 'SEO', showOnHome: true, description: 'Core technical and content ranking automation engine.' },
      { name: 'AIO', category: 'cms', status: 'Live', iconKey: 'AIO', showOnHome: true, description: 'Google AI Overview monitoring and extraction tracking.' },
      { name: 'GEO', category: 'cms', status: 'Live', iconKey: 'GEO', showOnHome: true, description: 'Generative engine citation share optimization.' },
      { name: 'AEO', category: 'cms', status: 'Live', iconKey: 'AEO', showOnHome: true, description: 'Answer engine snippet and structured schema engine.' },
      { name: 'Coding', category: 'dev', status: 'Live', iconKey: 'Coding', showOnHome: true, description: 'Automated robots.txt, sitemap, and Core Web Vitals fixes.' },
      { name: 'Influencer', category: 'social', status: 'Live', iconKey: 'Influencer', showOnHome: true, description: 'Creator discovery and AI-cited mention workflows.' },
      { name: 'Writer', category: 'cms', status: 'Live', iconKey: 'Writer', showOnHome: true, description: 'Grounded long-form editorial drafting in your voice.' },
      { name: 'UGC Video', category: 'social', status: 'Live', iconKey: 'UGC Video', showOnHome: true, description: 'Short-form video briefs tuned for search discovery.' },
      { name: 'WordPress', category: 'cms', status: 'Live', iconKey: 'Writer', showOnHome: false, description: 'One-click draft push, schema injection, and canonical sync.' },
      { name: 'Webflow', category: 'cms', status: 'Live', iconKey: 'Coding', showOnHome: false, description: 'CMS collection publishing with automated meta fields.' },
      { name: 'Sanity', category: 'cms', status: 'Live', iconKey: 'AEO', showOnHome: false, description: 'Structured headless content mutations via signed webhook.' },
    ] as const

    for (let i = 0; i < integrations.length; i++) {
      await payload.create({
        collection: 'integrations',
        data: { ...integrations[i], sortOrder: i + 1 },
      })
    }
  }

  // 3. Seed Pricing Plans (ALL marked "Coming Soon" — NO payments!)
  const existingPlans = await payload.count({ collection: 'pricing-plans' })
  if (existingPlans.totalDocs === 0) {
    const plans = [
      {
        badge: 'Starter',
        secondaryBadge: 'Solo',
        name: 'Indie & Early Stage',
        description: 'For solo founders and single-site launches tracking SEO & AI visibility.',
        monthlyPrice: '$49',
        annualPrice: '$39',
        ctaLabel: 'Coming Soon',
        featured: false,
        features: [
          { text: '1 domain & workspace' },
          { text: '4 core agents (SEO, GEO, AEO, Writer)' },
          { text: '150 tracked AI & SERP prompts' },
          { text: '10 grounded articles / month' },
          { text: 'Google Search Console & GA4 sync' },
        ],
        sortOrder: 1,
      },
      {
        badge: 'Most Popular',
        secondaryBadge: 'Growth',
        name: 'Growing SaaS Teams',
        description: 'Full autonomous swarm across search, AI models, and communities.',
        monthlyPrice: '$149',
        annualPrice: '$119',
        ctaLabel: 'Coming Soon',
        featured: true,
        features: [
          { text: 'Up to 5 domains & 5 seats' },
          { text: 'All 12 autonomous agents unlocked' },
          { text: '1,000 tracked AI & SERP prompts' },
          { text: '40 grounded articles + GitHub PRs / mo' },
          { text: 'Reddit, X & LinkedIn agent queues' },
          { text: 'CMS sync (WordPress, Webflow, Sanity, Framer)' },
        ],
        sortOrder: 2,
      },
      {
        badge: 'Scale',
        secondaryBadge: 'Teams',
        name: 'Agencies & Multi-Brand',
        description: 'High-volume orchestration, webhooks, and dedicated onboarding.',
        monthlyPrice: '$399',
        annualPrice: '$319',
        ctaLabel: 'Coming Soon',
        featured: false,
        features: [
          { text: '20 domains & unlimited seats' },
          { text: '5,000 tracked AI & SERP prompts' },
          { text: 'Unlimited drafts & schema checks' },
          { text: 'REST API & signed webhooks' },
          { text: 'Priority SLA & Slack channel' },
        ],
        sortOrder: 3,
      },
    ]
    for (const p of plans) {
      await payload.create({ collection: 'pricing-plans', data: p })
    }
  }

  // 4. Seed Blog Posts
  const existingPosts = await payload.count({ collection: 'posts' })
  if (existingPosts.totalDocs === 0) {
    const posts = [
      {
        slug: 'generative-engine-optimization-playbook',
        title: 'The Engineering Playbook for Generative Engine Optimization (GEO)',
        category: 'GEO' as const,
        status: 'published' as const,
        featured: true,
        issueLabel: 'ISSUE #01',
        readTime: '8 min read',
        publishedAt: '2026-12-20T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'Why classic keyword density fails inside LLM answer synthesis — and the exact entity, citation, and structured-data signals that get brands quoted across ChatGPT, Gemini, and Perplexity.',
        content: makeRichText([
          { type: 'p', text: 'Search has shifted from a ranked list of ten blue links to synthesized answers backed by a handful of trusted sources. Ranking #4 on Google no longer guarantees visibility when AI Overviews, ChatGPT Search, Gemini, or Perplexity answer the buyer question directly before a click ever happens.' },
          { type: 'h2', text: 'Why classic SEO is no longer enough' },
          { type: 'p', text: 'Traditional optimization targeted document-level relevance: title tags, keyword placement, and backlink count. Retrieval-augmented language models add a second filter on top: passage-level verifiability. They retrieve candidate chunks, compare factual consistency across independent sources, and only cite pages that express clear, unambiguous claims.' },
          { type: 'quote', text: 'In generative search, you are no longer competing only for the click. You are competing to become the source sentence inside the synthesized answer.' },
          { type: 'h2', text: 'Write retrievable, citable claims' },
          { type: 'p', text: 'Long marketing introductions bury the facts models actually extract. Structure critical product and research pages so each section opens with a crisp, self-contained answer block.' },
          { type: 'ul', items: ['Lead with the definition in the first two sentences under every heading.', 'Attach concrete numbers, benchmarks, dates, and limits instead of vague adjectives.', 'Keep terminology consistent across docs, blog posts, and JSON-LD schema.'] },
          { type: 'h2', text: 'Build cross-domain entity consensus' },
          { type: 'ul', items: ['Public technical documentation and GitHub repositories with accurate READMEs.', 'Authentic comparison threads and answers on Reddit and Quora.', 'Original research posts syndicated cleanly to Substack and Medium with canonical tags.', 'Consistent organization metadata (sameAs links) in JSON-LD across every key page.'] },
          { type: 'h2', text: 'Weekly GEO execution checklist' },
          { type: 'ul', items: ['Audit top 25 buyer prompts for citation losses across Gemini, ChatGPT, and Perplexity.', 'Refresh stale statistics on pages older than 90 days.', 'Verify JSON-LD schema matches visible copy on every landing page.', 'Ship one primary-data asset each week that other sites naturally cite.'] },
        ]),
      },
      {
        slug: 'autonomous-agent-swarm-architecture',
        title: 'Inside the seoq 2.0 Autonomous Agent Swarm Architecture',
        category: 'Engineering' as const,
        status: 'published' as const,
        featured: false,
        issueLabel: 'ISSUE #02',
        readTime: '6 min read',
        publishedAt: '2026-12-12T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'How we split discovery, planning, verification, and publishing across 12 specialized agents to eliminate hallucinations before content ever reaches your CMS.',
        content: makeRichText([
          { type: 'p', text: 'Single-prompt marketing bots fail for a predictable reason: research, synthesis, writing, and fact-checking all happen inside one unchecked pass. When a model invents a metric, nothing stops it before publication.' },
          { type: 'h2', text: 'The four-layer swarm pipeline' },
          { type: 'ul', items: ['Discovery Layer: SEO, GEO, AEO, Reddit, and X agents ingest live SERP diffs and citation gaps.', 'Planning Layer: Opportunities are scored by commercial intent and AI overview presence.', 'Execution Layer: Writer, Coding, and Distribution agents produce grounded drafts and GitHub PRs.', 'Verification Layer: An independent verifier checks every numeric claim and quote against retrieved source snapshots.'] },
          { type: 'h2', text: 'Human-in-the-loop shipping' },
          { type: 'p', text: 'Autonomous should never mean reckless. Outputs arrive as reviewable drafts inside Payload CMS or pull requests inside GitHub so your team retains full editorial control.' },
        ]),
      },
      {
        slug: 'deploying-payload-nextjs-on-coolify',
        title: 'Deploying Payload CMS 3 + Next.js on Coolify With One Persistent Volume',
        category: 'Deployment' as const,
        status: 'published' as const,
        featured: false,
        issueLabel: 'ISSUE #03',
        readTime: '5 min read',
        publishedAt: '2026-12-04T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'Run a full headless CMS, visual /admin panel, blog, and persistent SQLite email store inside a single lightweight container on Coolify.',
        content: makeRichText([
          { type: 'p', text: 'Pairing Next.js App Router with Payload CMS 3 and SQLite lets you ship a complete SaaS showcase, rich-text blog, feature flags, and email collection database inside one self-hosted container on Coolify.' },
          { type: 'h2', text: 'Persistent volume setup' },
          { type: 'p', text: 'Mount a Coolify Persistent Storage volume to /data so both /data/seoq.db and uploaded media in /data/media survive every git-push redeploy safely.' },
          { type: 'code', text: 'DATABASE_URI=file:/data/seoq.db  |  MEDIA_DIR=/data/media  |  PAYLOAD_SECRET=strong-random-hex' },
          { type: 'h2', text: 'Toggle features from /admin' },
          { type: 'p', text: 'Open Site Settings inside /admin to turn Newsletter signups, Waitlist forms, Announcement Bars, or Navigation links ON and OFF without editing code or redeploying.' },
        ]),
      },
      {
        slug: 'reddit-threads-ai-citations',
        title: 'Why Authentic Reddit Threads Dominate AI Product Recommendations',
        category: 'Research' as const,
        status: 'published' as const,
        featured: false,
        issueLabel: 'ISSUE #04',
        readTime: '7 min read',
        publishedAt: '2026-11-26T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'How community discussions shape answer-engine shortlists across commercial comparison prompts — and how to participate with real signal instead of spam.',
        content: makeRichText([
          { type: 'p', text: 'Ask almost any AI search engine for the best tool in a software category and it consistently blends official docs with real human threads from Reddit and specialized forums.' },
          { type: 'h2', text: 'What separates cited comments from noise' },
          { type: 'ul', items: ['Direct hands-on experience with concrete configs and trade-offs.', 'Honest disclosures of who a product is not built for.', 'Helpful plain-text explanations without aggressive link stuffing.'] },
        ]),
      },
      {
        slug: 'aeo-structured-data-patterns',
        title: 'Structured Data Patterns That Actually Move Answer-Engine Pickup',
        category: 'AEO' as const,
        status: 'published' as const,
        featured: false,
        issueLabel: 'ISSUE #05',
        readTime: '6 min read',
        publishedAt: '2026-11-18T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'Practical JSON-LD blueprints for SoftwareApplication, FAQPage, and BlogPosting schemas that eliminate ambiguity for crawlers and LLM indexers.',
        content: makeRichText([
          { type: 'p', text: 'Clean JSON-LD lowers the effort required for search crawlers and LLM indexers to verify who published a page, what entity it represents, and when it was last updated.' },
          { type: 'h2', text: 'Prevent schema drift' },
          { type: 'p', text: 'Always generate structured data directly from your CMS records so titles, publish dates, and descriptions never fall out of sync with visible copy.' },
        ]),
      },
      {
        slug: 'capturing-zero-click-search-demand',
        title: 'Capturing Zero-Click Demand When CTR Drops Across Classic SERPs',
        category: 'SEO' as const,
        status: 'published' as const,
        featured: false,
        issueLabel: 'ISSUE #06',
        readTime: '5 min read',
        publishedAt: '2026-11-09T09:00:00.000Z',
        author: 'seoq Research Team',
        excerpt: 'How modern SaaS teams design content portfolios that win both AI answer-box citations and high-intent direct clicks.',
        content: makeRichText([
          { type: 'p', text: 'Across informational queries, impressions keep rising while classic organic click-through rates compress. Winning teams split their content into Citation Hubs for answer boxes and Destination Assets that reward deep visits.' },
        ]),
      },
    ]

    for (const post of posts) {
      await payload.create({ collection: 'posts', data: post })
    }
  }
}
