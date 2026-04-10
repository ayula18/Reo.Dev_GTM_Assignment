import type { Enrichment, OnePagerContent, AIProvider } from '../types';
import { safeJsonParse } from '../utils/helpers';

/**
 * Generate one-pager content using the selected AI provider.
 */
export async function generateOnePagerContent(
  companyName: string,
  domain: string,
  enrichment: Enrichment,
  apiKey: string,
  provider: AIProvider = 'anthropic'
): Promise<OnePagerContent> {
  const prompt = buildPrompt(companyName, domain, enrichment);

  if (provider === 'openai') {
    return callOpenAI(prompt, apiKey);
  }
  return callAnthropic(prompt, apiKey);
}

function buildPrompt(companyName: string, domain: string, enrichment: Enrichment): string {
  return `[SYSTEM CONTEXT]
You are a senior Solutions Engineer at Reo.Dev, a developer intent signal platform that tracks 625M+ developer activity signals across 30+ platforms (GitHub, npm, pip, Docker Hub, CLI, docs, communities).

Reo.Dev helps developer tool companies:
- Deanonymize who is using their open-source tools (GitHub stars → company identification)
- Track package installs (npm/pip/Docker) and map them to enterprise accounts
- Surface high-intent accounts based on developer activity signals
- Power targeted sales outreach, marketing campaigns, and demand generation
- Convert anonymous developer adoption into measurable pipeline

[TASK]
Generate a personalized sales one-pager for ${companyName} (${domain}) explaining why Reo.Dev is a perfect fit for them. Model your output on the exact structure of reodev.co/elastic — every section must be deeply specific to ${companyName}'s industry, products, and competitive landscape.

[ENRICHMENT DATA]
Homepage Title: ${enrichment.page_title || 'N/A'}
Homepage Description: ${enrichment.meta_description || 'N/A'}
GitHub Found: ${enrichment.github_found}
GitHub Stars: ${enrichment.github_total_stars || 0}
GitHub Top Repo: ${enrichment.github_top_repo || 'N/A'}
GitHub Languages: ${enrichment.github_languages || 'N/A'}
npm Found: ${enrichment.npm_found}
npm Package Count: ${enrichment.npm_package_count || 0}
npm Top Package: ${enrichment.npm_top_package || 'N/A'}
Docker Found: ${enrichment.docker_found}
Docker Image Count: ${enrichment.docker_image_count || 0}
Docker Top Image: ${enrichment.docker_top_image || 'N/A'}
Docker Top Pulls: ${enrichment.docker_top_pulls || 0}

[INSTRUCTIONS]
Write compelling, specific, data-driven content. Every sentence should feel deeply researched and personal to ${companyName} — never generic. Reference actual signal data. Name real competitor products, real technology names, real user personas. Write like a senior SE who studied this company for hours before the call.

Respond with ONLY valid JSON matching this exact schema:

{
  "headline": "A punchy 8-12 word headline. Reference a specific metric if available. Example: 'Turn Elastic's 67K GitHub Stars Into Enterprise Pipeline'",

  "subheadline": "2-3 sentences. Mention Reo.Dev by name. Name specific competitors in BOLD (use **name**). Describe what signals Reo.Dev tracks for this company. Example: 'Reo.dev tracks developer activity across search infrastructure discussions, observability pipeline research, and competitive evaluation of **Splunk**, **Datadog**, **OpenSearch**, **Grafana**, **Cribl** – helping Elastic identify and convert high-intent accounts.'",

  "hero_signals": [
    "6 concise signal descriptions for the hero panel. Each 15-25 words. Example: 'Engineers deploying Elasticsearch clusters for full-text search, log analytics, and observability pipelines.' Make each signal describe a DIFFERENT type of developer activity specific to ${companyName}."
  ],

  "overview": {
    "heading": "The GTM engine for ${companyName}'s [industry-specific growth motion]",
    "subheading": "2-3 sentences about how the market is shifting and how Reo.Dev helps ${companyName} reach evaluating teams first.",
    "cards": [
      {
        "title": "Track Developer Intent",
        "description": "Describe what specific developer behaviors Reo.Dev tracks for ${companyName}. Reference competitors. Example: 'Identify engineers researching search infrastructure, evaluating Splunk/Datadog alternatives, and building observability pipelines with ELK stack.'",
        "icon": "eye"
      },
      {
        "title": "Buyer Prediction",
        "description": "Describe how Reo.Dev triangulates buyers using technographic signals specific to ${companyName}'s market. Reference competitor tools.",
        "icon": "target"
      },
      {
        "title": "Outreach & Campaigns",
        "description": "Describe how identified buyers sync with sales/marketing tools. Mention Salesforce, HubSpot, Outreach by name.",
        "icon": "send"
      }
    ]
  },

  "technographics": {
    "heading": "[Industry category] technologies we track for ${companyName}",
    "target_technologies": ["List 5-8 of ${companyName}'s own products/technologies. Example for Elastic: Elasticsearch, Kibana, Logstash, Beats, Elastic APM, Elastic SIEM, Elastic Cloud"],
    "competitors": ["List 4-6 direct competitors/alternatives. Example for Elastic: Splunk, Datadog, OpenSearch, Grafana Loki, Cribl"]
  },

  "intent_signals": {
    "heading": "Track developer intent signals across the [${companyName}'s industry] ecosystem",
    "subheading": "2-3 sentences about what specific signal categories indicate buying intent. Reference ${companyName}'s main technologies and competitors.",
    "first_party": [
      {
        "title": "Website Behavior",
        "icon": "globe",
        "description": "Specific page types relevant to ${companyName}. Example: 'Pricing pages, solution guides, Elastic Cloud console & free trial signups'"
      },
      {
        "title": "Documentation Activity",
        "icon": "file-text",
        "description": "Specific docs relevant to ${companyName}. Example: 'Elasticsearch API docs, Kibana dashboards, APM setup & SIEM configuration guides'"
      },
      {
        "title": "Telemetry Data",
        "icon": "activity",
        "description": "Usage patterns. Example: 'Cluster sizing patterns, index volume, cloud region preferences & deployment types'"
      },
      {
        "title": "User Identity",
        "icon": "user-check",
        "description": "Signup/trial signals. Example: 'Cloud signups, free trial activations & enterprise contact submissions'"
      },
      {
        "title": "Platform Usage",
        "icon": "layers",
        "description": "Product-specific usage. Example: 'Search workload types, observability deployments & security solution configurations'"
      }
    ],
    "third_party": [
      {
        "title": "GitHub Activity",
        "icon": "github",
        "description": "Repos/SDK usage. Example: 'Repos using Elasticsearch clients, Beats, Logstash, and search infrastructure tools'"
      },
      {
        "title": "Technographics",
        "icon": "cpu",
        "description": "Competitor tech stacks. Example: 'Companies running Splunk, Datadog, New Relic, Sumo Logic, or OpenSearch'"
      },
      {
        "title": "Competitor Evaluation",
        "icon": "shuffle",
        "description": "Active comparisons. Example: 'Teams evaluating Splunk, Datadog, OpenSearch, Grafana Loki & Cribl'"
      },
      {
        "title": "Community & Forums",
        "icon": "message-square",
        "description": "Forum activity. Example: 'Reddit, StackOverflow & HackerNews discussions on search, observability & SIEM'"
      },
      {
        "title": "LinkedIn Signals",
        "icon": "linkedin",
        "description": "Decision-maker activity. Example: 'Decision-makers engaging with search infrastructure, observability & security content'"
      },
      {
        "title": "Job Changes",
        "icon": "briefcase",
        "description": "Hiring signals. Example: 'Stakeholders joining teams in e-commerce, fintech, cybersecurity & SaaS'"
      }
    ]
  },

  "reo_intelligence": {
    "heading": "The kind of intel you can expect",
    "subheading": "2-3 sentences about how Reo.Dev identifies teams that are consolidating/evaluating in ${companyName}'s space.",
    "buyer_criteria": [
      "5 specific criteria for identifying ${companyName}'s potential buyers. Each should reference REAL competitor products, technologies, and use cases. Example: 'Companies running Splunk or Datadog looking for cost-effective search and observability alternatives with Elastic Cloud'"
    ],
    "potential_buyers": [
      {
        "name": "A realistic first name + last name",
        "title": "A realistic VP/Director/Head title relevant to ${companyName}'s buyer",
        "company_type": "A realistic company type. Example: 'E-commerce Marketplace Platform'",
        "status": "One of: Ready to Buy, In POC, Discovering, Exploring",
        "intent_score": "A number 55-95"
      }
    ]
  },

  "gtm_gaps": [
    {
      "gap_title": "Short title. Example: 'Anonymous OSS Adoption at Scale'",
      "gap_description": "2-3 sentences describing the blind spot. Reference specific metrics and competitors.",
      "opportunity": "2-3 sentences on how Reo.Dev fills this gap."
    }
  ],

  "why_reodev": [
    {
      "feature": "Feature name. Example: 'GitHub Signal Intelligence'",
      "description": "What this feature does. Reference ${companyName}'s specific repos/packages.",
      "value_to_company": "Specific value for ${companyName}."
    }
  ],

  "integrations": {
    "heading": "Connect Reo.dev to your Marketing & Sales Stack",
    "subheading": "Add identified buyers to outreach sequences or marketing campaigns via our integrated tools.",
    "sales_outreach": {
      "title": "Sales Outreach",
      "description": "Target the right decision-makers with personalized outreach based on their specific developer intent signals.",
      "bullets": [
        "4 specific bullets for ${companyName}. Reference competitors and technologies. Example: 'Alert SDRs when target accounts start evaluating search or observability alternatives to Splunk or Datadog'"
      ]
    },
    "marketing_campaigns": {
      "title": "Marketing Campaigns",
      "description": "Run targeted marketing campaigns to nurture prospects based on their stage in the buyer journey.",
      "bullets": [
        "4 specific bullets for ${companyName}. Reference competitors and technologies. Example: 'Retarget companies researching observability consolidation and Splunk migration strategies'"
      ]
    }
  },

  "use_cases": [
    {
      "title": "Short title",
      "signal": "Specific signal example with company name placeholder",
      "insight": "What the signal means",
      "action": "What the SDR/marketer should do"
    }
  ],

  "cta_text": "Compelling CTA. Example: 'See which enterprises are already using ${companyName} — before your competitors do.'"
}

CRITICAL RULES:
- Generate exactly 6 hero_signals
- Generate exactly 3 overview cards (Track Developer Intent, Buyer Prediction, Outreach & Campaigns)
- Generate exactly 5-8 target_technologies and 4-6 competitors
- Generate exactly 5 first_party and 6 third_party intent signals
- Generate exactly 5 buyer_criteria
- Generate exactly 4 potential_buyers with scores 55-95
- Generate exactly 3 gtm_gaps
- Generate exactly 4 why_reodev items
- Generate exactly 4 sales_outreach bullets and 4 marketing_campaigns bullets
- Generate exactly 3 use_cases
- NEVER be generic. Every sentence references this SPECIFIC company, its products, its competitors, and its market.
- Use real data from the enrichment (star counts, package names, pull counts).
- Competitor names must be real companies in ${companyName}'s competitive landscape.
- Potential buyer names should sound realistic (diverse first/last names).`;
}

async function callOpenAI(prompt: string, apiKey: string): Promise<OnePagerContent> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const text = data.choices[0].message.content;
  return safeJsonParse<OnePagerContent>(text);
}

async function callAnthropic(prompt: string, apiKey: string): Promise<OnePagerContent> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 8192,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Anthropic API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const text = data.content
    .map((item: { type: string; text?: string }) =>
      item.type === 'text' ? item.text : ''
    )
    .filter(Boolean)
    .join('\n');

  return safeJsonParse<OnePagerContent>(text);
}
