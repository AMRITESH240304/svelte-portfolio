<script lang="ts">
  import Skills from '$lib/components/about/Skills.svelte';
  import OpenSource from '$lib/components/about/OpenSource.svelte';
  import Experiments from '$lib/components/about/Experiments.svelte';
  import Tools from '$lib/components/about/Tools.svelte';

  const tabs = [
    { id: 'skills', label: 'Skills', component: Skills },
    { id: 'opensource', label: 'Open Source', component: OpenSource },
    {
      id: 'experiments',
      label: 'CodeCrafters Challenges Solved',
      component: Experiments
    },
    { id: 'tools', label: 'Tools', component: Tools }
  ] as const;

  let activeTab = $state<(typeof tabs)[number]['id']>('skills');
  const activePanel = $derived(tabs.find((tab) => tab.id === activeTab) ?? tabs[0]);
  const ActivePanel = $derived(activePanel.component);
</script>

<div class="p-8 space-y-8">
  <div class="flex gap-3 border-b border-gray-800 pb-3">
    {#each tabs as tab}
      <button
        onclick={() => (activeTab = tab.id)}
        class="px-4 py-2 rounded-md text-sm"
        class:bg-cyan-500={activeTab === tab.id}
        class:text-black={activeTab === tab.id}
        class:bg-gray-800={activeTab !== tab.id}
        class:text-gray-300={activeTab !== tab.id}
      >
        {tab.label}
      </button>
    {/each}
  </div>

  <ActivePanel />
</div>