import type { Enrichment } from '../types';

/**
 * Fetch GitHub repository data for a company.
 */
async function fetchGitHubData(companyName: string): Promise<Partial<Enrichment>> {
  try {
    const query = encodeURIComponent(`${companyName} in:name`);
    const res = await fetch(
      `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=5`,
      {
        headers: { Accept: 'application/vnd.github.v3+json' },
      }
    );

    if (!res.ok) {
      console.warn(`GitHub API returned ${res.status}`);
      return { github_found: false, github_total_stars: 0 };
    }

    const data = await res.json();
    const items = data.items || [];

    // Filter for repos likely owned by the company
    const companyLower = companyName.toLowerCase();
    const relevant = items.filter(
      (repo: { full_name: string; owner: { login: string } }) =>
        repo.full_name.toLowerCase().includes(companyLower) ||
        repo.owner.login.toLowerCase().includes(companyLower)
    );

    const repos = relevant.length > 0 ? relevant : items;

    if (repos.length === 0) {
      return { github_found: false, github_total_stars: 0 };
    }

    const totalStars = repos.reduce(
      (sum: number, r: { stargazers_count: number }) => sum + r.stargazers_count,
      0
    );
    const topRepo = repos[0];
    const languages = [
      ...new Set(
        repos
          .map((r: { language: string | null }) => r.language)
          .filter(Boolean)
      ),
    ].join(', ');

    return {
      github_found: true,
      github_total_stars: totalStars,
      github_top_repo: topRepo.full_name,
      github_top_stars: topRepo.stargazers_count,
      github_languages: languages || null,
    };
  } catch (err) {
    console.warn('GitHub API failed:', err);
    return { github_found: false, github_total_stars: 0 };
  }
}

/**
 * Fetch npm package data for a company.
 */
async function fetchNpmData(companyName: string): Promise<Partial<Enrichment>> {
  try {
    const query = encodeURIComponent(companyName);
    const res = await fetch(
      `https://registry.npmjs.org/-/v1/search?text=${query}&size=5`
    );

    if (!res.ok) {
      console.warn(`npm registry returned ${res.status}`);
      return { npm_found: false, npm_package_count: 0 };
    }

    const data = await res.json();
    const packages = data.objects || [];

    // Filter for packages scoped to the company
    const companyLower = companyName.toLowerCase();
    const relevant = packages.filter(
      (pkg: { package: { name: string; scope: string } }) =>
        pkg.package.name.toLowerCase().includes(companyLower) ||
        (pkg.package.scope && pkg.package.scope.toLowerCase().includes(companyLower))
    );

    const results = relevant.length > 0 ? relevant : packages;

    if (results.length === 0) {
      return { npm_found: false, npm_package_count: 0 };
    }

    return {
      npm_found: true,
      npm_package_count: data.total || results.length,
      npm_top_package: results[0].package.name,
    };
  } catch (err) {
    console.warn('npm registry failed:', err);
    return { npm_found: false, npm_package_count: 0 };
  }
}

/**
 * Fetch Docker Hub data for a company.
 * May fail due to CORS — handled gracefully.
 */
async function fetchDockerData(companyName: string): Promise<Partial<Enrichment>> {
  try {
    const query = encodeURIComponent(companyName);
    const res = await fetch(
      `https://hub.docker.com/v2/search/repositories/?query=${query}&page_size=5`
    );

    if (!res.ok) {
      console.warn(`Docker Hub returned ${res.status}`);
      return { docker_found: false, docker_image_count: 0 };
    }

    const data = await res.json();
    const results = data.results || [];

    if (results.length === 0) {
      return { docker_found: false, docker_image_count: 0 };
    }

    const topImage = results[0];
    return {
      docker_found: true,
      docker_image_count: data.count || results.length,
      docker_top_image: topImage.repo_name || topImage.name,
      docker_top_pulls: topImage.pull_count || 0,
    };
  } catch (err) {
    console.warn('Docker Hub API failed (likely CORS):', err);
    return { docker_found: false, docker_image_count: 0 };
  }
}

/**
 * Attempt to fetch homepage metadata.
 * Will likely fail due to CORS — handled gracefully.
 */
async function fetchHomepageData(domain: string): Promise<Partial<Enrichment>> {
  try {
    // Try a CORS proxy or direct fetch
    const url = `https://${domain}`;
    const res = await fetch(url, { mode: 'no-cors' });

    // no-cors mode returns opaque response, so we can't read it
    // Just mark as attempted
    if (res.type === 'opaque') {
      return {
        page_title: null,
        meta_description: null,
      };
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const descMatch = html.match(
      /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i
    );

    return {
      page_title: titleMatch ? titleMatch[1].trim() : null,
      meta_description: descMatch ? descMatch[1].trim() : null,
    };
  } catch (err) {
    console.warn('Homepage fetch failed (expected):', err);
    return { page_title: null, meta_description: null };
  }
}

/**
 * Orchestrate all enrichment sources.
 * Returns aggregated Enrichment data.
 */
export async function enrichCompany(
  companyName: string,
  domain: string,
  onStepChange?: (step: number) => void
): Promise<Enrichment> {
  const base: Enrichment = {
    page_title: null,
    meta_description: null,
    github_found: false,
    github_total_stars: 0,
    github_top_repo: null,
    github_top_stars: 0,
    github_languages: null,
    npm_found: false,
    npm_package_count: 0,
    npm_top_package: null,
    docker_found: false,
    docker_image_count: 0,
    docker_top_image: null,
    docker_top_pulls: 0,
  };

  // Step 1: Homepage
  onStepChange?.(0);
  const homepageData = await fetchHomepageData(domain);
  Object.assign(base, homepageData);

  // Step 2: GitHub
  onStepChange?.(1);
  const githubData = await fetchGitHubData(companyName);
  Object.assign(base, githubData);

  // Step 3: npm
  onStepChange?.(2);
  const npmData = await fetchNpmData(companyName);
  Object.assign(base, npmData);

  // Step 4: Docker
  onStepChange?.(3);
  const dockerData = await fetchDockerData(companyName);
  Object.assign(base, dockerData);

  return base;
}
