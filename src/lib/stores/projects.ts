import { writable } from 'svelte/store';

export type Project = {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
};

type ProjectState = {
  projects: Project[];
  loaded: boolean;
  error: string | null;
};

export const projectStore = writable<ProjectState>({
  projects: [],
  loaded: false,
  error: null
});