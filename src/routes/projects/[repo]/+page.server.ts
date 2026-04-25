import type { PageServerLoad } from './$types';
import { env } from '$env/dynamic/private';
import { marked } from 'marked';

type RepoPageData = {
  repo: string;
  readmeHtml: string;
  githubUrl: string;
  error: string | null;
};

export const load: PageServerLoad = async ({ params, fetch, url }) => {
  const repo = decodeURIComponent(params.repo);
  const owner = 'AMRITESH240304';
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-project-readme-page'
  };

  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const preferredBranch = url.searchParams.get('branch');
  const branchCandidates = [preferredBranch, 'main', 'master'].filter(
    (branch): branch is string => Boolean(branch)
  );
  const pathCandidates = ['README.md', 'readme.md', 'README.MD', 'Readme.md'];

  let markdown = '';
  let matchedBranch = branchCandidates[0] ?? 'main';

  for (const branch of branchCandidates) {
    for (const path of pathCandidates) {
      const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`;
      const rawRes = await fetch(rawUrl, { headers });

      if (!rawRes.ok) continue;

      const text = await rawRes.text();
      if (!text.trim()) continue;

      markdown = text;
      matchedBranch = branch;
      break;
    }

    if (markdown) break;
  }

  if (!markdown) {
    const result: RepoPageData = {
      repo,
      readmeHtml: '',
      githubUrl: `https://github.com/${owner}/${repo}`,
      error: 'README not found via raw.githubusercontent.com (tried main/master).'
    };

    return result;
  }

  const readmeHtml = await marked.parse(markdown);

  const result: RepoPageData = {
    repo,
    readmeHtml,
    githubUrl: `https://github.com/${owner}/${repo}/blob/${matchedBranch}/README.md`,
    error: null
  };

  return result;
};