import type { PageServerLoad } from './$types';
import type { Project } from '$lib/stores/projects';
import { env } from '$env/dynamic/private';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
  const username = 'AMRITESH240304';
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-project-page'
  };

  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  // Reduce repeated calls during normal browsing and refreshes.
  setHeaders({
    'cache-control': 'public, max-age=300'
  });

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
      { headers }
    );

    if (!res.ok) {
      const message =
        res.status === 403
          ? 'GitHub API rate limit exceeded. Add GITHUB_TOKEN in your .env to increase limits.'
          : `Unable to load projects (GitHub API ${res.status})`;

      return {
        projects: [],
        error: message
      };
    }

    const repos: unknown = await res.json();

    if (!Array.isArray(repos)) {
      return {
        projects: [],
        error: 'Unexpected response from GitHub API'
      };
    }

    const projects: Project[] = repos
      .filter((repo: any) => !repo.fork)
      .map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        stargazers_count: repo.stargazers_count,
        language: repo.language || 'Other'
      }));

    return { projects, error: null };
  } catch {
    return {
      projects: [],
      error: 'Unable to load projects right now'
    };
  }
};