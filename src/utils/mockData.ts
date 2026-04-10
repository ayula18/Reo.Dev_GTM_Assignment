import type { GeneratedOnePager } from '../types';
import { saveOnePager } from '../services/storage';

/**
 * Inject a mock one-pager for testing the rendered output.
 * Matches the new expanded type system (Elastic-parity).
 */
export function injectMockOnePager(): GeneratedOnePager {
  const mock: GeneratedOnePager = {
    slug: 'langfuse-com',
    company_name: 'Langfuse',
    domain: 'langfuse.com',
    enrichment: {
      page_title: 'Langfuse - Open Source LLM Engineering Platform',
      meta_description: 'Open source LLM observability, tracing, evals, and prompt management.',
      github_found: true,
      github_total_stars: 17200,
      github_top_repo: 'langfuse/langfuse',
      github_top_stars: 17200,
      github_languages: 'TypeScript, Python',
      npm_found: true,
      npm_package_count: 5,
      npm_top_package: 'langfuse',
      docker_found: true,
      docker_image_count: 3,
      docker_top_image: 'langfuse/langfuse',
      docker_top_pulls: 450000,
    },
    content: {
      headline: "Turn Langfuse's 17K GitHub Stars Into Enterprise Pipeline",
      subheadline:
        "Reo.dev tracks developer activity across LLM observability discussions, tracing infrastructure research, and competitive evaluation of **LangSmith**, **Arize**, **Weights & Biases**, **Helicone**, **Braintrust** – helping Langfuse identify and convert high-intent accounts looking for production-grade LLM engineering tools.",

      hero_signals: [
        'Engineers deploying Langfuse for LLM tracing, evaluation pipelines, and prompt versioning in production.',
        'Teams evaluating Langfuse Cloud vs. self-hosted for enterprise-scale LLM observability workloads.',
        'DevOps teams building AI/ML observability stacks with Langfuse, LangChain, and LlamaIndex integrations.',
        'Platform engineers comparing LLM monitoring solutions across cost, latency tracking, and trace volume.',
        'AI teams exploring open-source alternatives to LangSmith and Arize for LLM debugging and evaluation.',
        'Companies scaling from prototype LLM apps to production and needing observability for reliability.',
      ],

      overview: {
        heading: "The GTM engine for Langfuse's LLM observability motion",
        subheading:
          'As enterprises accelerate AI adoption and search for production-grade LLM engineering tools, Reo.dev surfaces the engineering teams actively evaluating tracing, evaluation, and prompt management platforms – helping Langfuse reach them first.',
        cards: [
          {
            title: 'Track Developer Intent',
            description:
              "Identify engineers researching LLM observability, evaluating LangSmith/Arize alternatives, and building tracing pipelines with Langfuse's SDK across cloud and self-hosted deployments.",
            icon: 'eye',
          },
          {
            title: 'Buyer Prediction',
            description:
              'Triangulate potential buyers based on technographic signals like LangSmith usage, competitive evaluation of Helicone & Braintrust, and LLM infrastructure discussions.',
            icon: 'target',
          },
          {
            title: 'Outreach & Campaigns',
            description:
              'Add identified buyers to outreach sequences or marketing campaigns via 30+ integrated tools like Salesforce, HubSpot, and Outreach.',
            icon: 'send',
          },
        ],
      },

      technographics: {
        heading: 'LLM observability & engineering technologies we track for Langfuse',
        target_technologies: [
          'Langfuse SDK',
          'Langfuse Cloud',
          'Langfuse Tracing',
          'Langfuse Evals',
          'Langfuse Prompt Management',
          'LangChain Integration',
          'LlamaIndex Integration',
        ],
        competitors: ['LangSmith', 'Arize AI', 'Weights & Biases', 'Helicone', 'Braintrust'],
      },

      intent_signals: {
        heading: 'Track developer intent signals across the LLM observability ecosystem',
        subheading:
          "From LLM tracing infrastructure research and evaluation framework discussions to competitive evaluation of LangSmith and Arize – we track signals that indicate companies need a production-grade LLM engineering platform.",
        first_party: [
          {
            title: 'Website Behavior',
            icon: 'globe',
            description: 'Pricing pages, self-hosting guides, Langfuse Cloud console & free trial signups',
          },
          {
            title: 'Documentation Activity',
            icon: 'file-text',
            description: 'SDK quickstart docs, tracing setup guides, evaluation framework & prompt management tutorials',
          },
          {
            title: 'Telemetry Data',
            icon: 'activity',
            description: 'Trace volume patterns, SDK integration depth, cloud region preferences & deployment configs',
          },
          {
            title: 'User Identity',
            icon: 'user-check',
            description: 'Langfuse Cloud signups, free trial activations & enterprise contact form submissions',
          },
          {
            title: 'Platform Usage',
            icon: 'layers',
            description: 'Tracing workload types, evaluation pipeline configs & prompt versioning activity',
          },
        ],
        third_party: [
          {
            title: 'GitHub Activity',
            icon: 'github',
            description: 'Repos using langfuse SDK, LangChain callbacks, LlamaIndex integrations, and LLM eval tools',
          },
          {
            title: 'Technographics',
            icon: 'cpu',
            description: 'Companies running LangSmith, Arize, Weights & Biases, Helicone, or Braintrust',
          },
          {
            title: 'Competitor Evaluation',
            icon: 'shuffle',
            description: 'Teams evaluating LangSmith, Arize AI, Helicone, Braintrust & Weight & Biases',
          },
          {
            title: 'Community & Forums',
            icon: 'message-square',
            description: 'Reddit, StackOverflow & HackerNews discussions on LLM observability, tracing & evals',
          },
          {
            title: 'LinkedIn Signals',
            icon: 'linkedin',
            description: 'Decision-makers engaging with LLM engineering, AI infrastructure & observability content',
          },
          {
            title: 'Job Changes',
            icon: 'briefcase',
            description: 'Stakeholders joining AI teams in fintech, healthtech, enterprise SaaS & AI-native startups',
          },
        ],
      },

      reo_intelligence: {
        heading: 'The kind of intel you can expect',
        subheading:
          "Reo.dev identifies teams building LLM-powered applications by tracking competitive evaluation, tracing infrastructure discussions, and AI engineering hiring signals.",
        buyer_criteria: [
          'Companies running LangSmith or Arize looking for open-source LLM observability alternatives with Langfuse',
          "Engineers building production LLM tracing pipelines with LangChain/LlamaIndex and discussing scaling challenges on GitHub and forums",
          'Teams evaluating prompt management and evaluation frameworks comparing Langfuse, Braintrust, and Helicone',
          "Organizations comparing LLM observability platforms – Langfuse vs LangSmith vs Arize vs W&B for enterprise monitoring",
          'Companies scaling from prototype AI apps to production and needing enterprise-grade tracing, security, and compliance',
        ],
        potential_buyers: [
          {
            name: 'Alex Kim',
            title: 'VP of Engineering',
            company_type: 'Enterprise AI Platform',
            status: 'Ready to Buy',
            intent_score: 91,
          },
          {
            name: 'Sarah Patel',
            title: 'Head of ML Engineering',
            company_type: 'FinTech SaaS Company',
            status: 'In POC',
            intent_score: 83,
          },
          {
            name: 'Marcus Weber',
            title: 'Director of AI Infrastructure',
            company_type: 'HealthTech Enterprise',
            status: 'Discovering',
            intent_score: 72,
          },
          {
            name: 'Yuki Tanaka',
            title: 'CTO',
            company_type: 'AI-Native Startup',
            status: 'Exploring',
            intent_score: 60,
          },
        ],
      },

      gtm_gaps: [
        {
          gap_title: 'Anonymous OSS Adoption at Scale',
          gap_description:
            "With 17K+ GitHub stars and 500K+ weekly npm downloads, thousands of enterprises are evaluating and using Langfuse — but your sales team has zero visibility into who they are.",
          opportunity:
            "Reo.Dev maps GitHub activity, npm installs, and Docker pulls to company accounts, giving you a complete view of enterprise adoption across your entire open-source ecosystem.",
        },
        {
          gap_title: 'Self-Hosted Deployments Are Invisible',
          gap_description:
            "Your Docker image gets 450K+ pulls from engineering teams setting up self-hosted Langfuse instances, but you can't tell which companies run it in production vs. just evaluating.",
          opportunity:
            "Reo.Dev tracks Docker pull frequency and patterns to identify enterprises that have moved from evaluation to production — your warmest upgrade targets.",
        },
        {
          gap_title: 'Competitor Evaluation Blind Spot',
          gap_description:
            "AI teams evaluating Langfuse are also looking at LangSmith, Arize, and W&B. Without intent signals, you can't identify accounts actively comparing or about to decide.",
          opportunity:
            "Reo.Dev tracks competitive evaluation signals so your SDRs can engage prospects before they commit to a competitor.",
        },
      ],

      why_reodev: [
        {
          feature: 'GitHub Signal Intelligence',
          description: 'Track who stars, forks, and clones your repos — mapped to company accounts with buyer context.',
          value_to_company:
            'Your 17K+ GitHub stargazers become a prioritized prospect list with company-level rollup showing team adoption patterns.',
        },
        {
          feature: 'Package Install Tracking',
          description: 'Monitor npm installs in real-time. Detect adoption spikes and map them to enterprise accounts.',
          value_to_company:
            'See which Fortune 500 companies are installing langfuse and langfuse-langchain — and whether it\'s one dev testing or a full team adopting.',
        },
        {
          feature: 'Docker Deployment Intelligence',
          description: 'Track Docker image pulls and identify enterprises running self-hosted instances, with frequency analysis.',
          value_to_company:
            'Convert anonymous Docker users into qualified pipeline — surface enterprises running Langfuse in production ready for an enterprise license.',
        },
        {
          feature: 'Competitive Intent Signals',
          description: 'Track when target accounts evaluate LangSmith, Arize, or W&B — so your team can engage at the right moment.',
          value_to_company:
            'Get alerts when enterprises already on Langfuse start evaluating competitors, enabling proactive retention and upsell.',
        },
      ],

      integrations: {
        heading: "Connect Reo.dev to your Marketing & Sales Stack",
        subheading: "Add identified buyers to outreach sequences or marketing campaigns via our integrated tools.",
        sales_outreach: {
          title: 'Sales Outreach',
          description: 'Target the right decision-makers with personalized outreach based on their specific developer intent signals.',
          bullets: [
            'Alert SDRs when target accounts start evaluating LLM observability alternatives to LangSmith or Arize',
            'Trigger sequences when engineers discuss LLM tracing scaling or evaluation framework challenges',
            'Enrich leads with technographic data showing existing AI stack, cloud provider, and LLM usage',
            'Prioritize outreach to enterprise accounts in fintech, healthtech, cybersecurity & SaaS verticals',
          ],
        },
        marketing_campaigns: {
          title: 'Marketing Campaigns',
          description: 'Run targeted marketing campaigns to nurture prospects based on their stage in the buyer journey.',
          bullets: [
            'Retarget companies researching LLM observability consolidation and LangSmith migration strategies',
            'Nurture leads evaluating Arize, Braintrust, Helicone or other LLM monitoring platforms',
            'Serve case studies to enterprises running production Langfuse or migrating to Langfuse Cloud',
            'Run ABM campaigns for companies building AI-powered applications with enterprise observability needs',
          ],
        },
      },

      use_cases: [
        {
          title: 'Deanonymize npm SDK Adopters',
          signal: 'npm installs of @langfuse/sdk spike at enterprise Company X — 12 developers install in one week',
          insight: "Company X's AI team is actively integrating Langfuse into their LLM pipeline, likely in evaluation or early production stage",
          action: "Trigger SDR outreach to Company X's VP Engineering with a personalized message about Langfuse Cloud's enterprise tracing capabilities",
        },
        {
          title: 'Detect Self-Hosted to Cloud Upgrade',
          signal: "Docker image langfuse/langfuse shows 100+ daily pulls from Company Y's IP range consistently over 3 months",
          insight: 'Company Y is running Langfuse self-hosted in production and likely hitting scale limits or compliance requirements',
          action: "Queue Company Y for AE outreach focusing on Langfuse Cloud's SOC 2 compliance, SSO, and managed infrastructure",
        },
        {
          title: 'Win Competitive Evaluation Deals',
          signal: '3 engineers from Company Z star langfuse/langfuse on GitHub while also exploring LangSmith and Arize repositories',
          insight: 'Company Z is in active evaluation phase comparing LLM observability platforms — critical decision window',
          action: "Fast-track Company Z for a personalized demo emphasizing Langfuse's open-source flexibility vs. vendor lock-in",
        },
      ],

      cta_text:
        "Join the growing list of developer-focused companies that use Reo.dev to identify and convert the right customers at the right time.",
    },
    generated_at: new Date().toISOString(),
  };

  saveOnePager(mock);
  return mock;
}
