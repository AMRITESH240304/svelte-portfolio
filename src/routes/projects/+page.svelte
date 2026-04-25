<script lang="ts">
  import { projectStore, type Project } from '$lib/stores/projects';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let activeTab = $state("All");
  let projects = $state<Project[]>([]);
  let loaded = $state(false);
  let error = $state<string | null>(null);

  $effect(() => {
    if (data.projects.length > 0) {
      projectStore.set({
        projects: data.projects,
        loaded: true,
        error: null
      });
    } else if (data.error) {
      projectStore.update((state) => ({
        projects: state.projects,
        loaded: state.loaded,
        error: data.error
      }));
    }
  });

  $effect(() => {
    const unsubscribe = projectStore.subscribe((value) => {
      projects = value.projects;
      loaded = value.loaded;
      error = value.error;
    });

    return unsubscribe;
  });

  const languages = $derived([
    "All",
    ...Array.from(new Set(projects.map(p => p.language)))
  ]);

  const filteredProjects = $derived(
    activeTab === "All"
      ? projects
      : projects.filter(p => p.language === activeTab)
  );
</script>

<div class="p-8 space-y-6">
  <div class="flex flex-wrap gap-2 border-b border-gray-800 pb-3">
    {#each languages as lang}
      <button
    onclick={() => activeTab = lang}
    class="px-3 py-1 rounded-md text-sm transition-all"
    class:bg-cyan-500={activeTab === lang}
    class:text-black={activeTab === lang}
    class:bg-gray-800={activeTab !== lang}
    class:text-gray-300={activeTab !== lang}
    >
    {lang}
    </button>
    {/each}
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    {#each filteredProjects as project}
      <a
        href={`/projects/${encodeURIComponent(project.name)}`}
        class="group border border-gray-800 p-4 rounded hover:border-cyan-500/50 transition-all bg-gray-900/30"
      >
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-cyan-400 font-bold group-hover:underline">
            {project.name}
          </h3>
          <span class="text-xs text-gray-500">
            ⭐ {project.stargazers_count}
          </span>
        </div>

        <p class="text-sm text-gray-400 line-clamp-2">
          {project.description || 'No description provided.'}
        </p>

        <div class="mt-2 text-xs text-gray-500 uppercase">
          {project.language}
        </div>
      </a>
    {/each}
  </div>

  {#if error}
    <p class="text-sm text-red-400">{error}</p>
  {:else if loaded && projects.length === 0}
    <p class="text-sm text-gray-400">No projects found.</p>
  {/if}

</div>