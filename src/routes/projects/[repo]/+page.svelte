<script lang="ts">
  type RepoPageData = {
    repo: string;
    readmeHtml: string;
    githubUrl: string;
    error: string | null;
  };

  let { data }: { data: RepoPageData } = $props();
</script>

<div class="p-8 prose prose-invert max-w-4xl">
  <h1>{data.repo}</h1>

  {#if data.error}
    <p class="text-red-400">{data.error}</p>
    <p>
      <a href={data.githubUrl} target="_blank" rel="noopener noreferrer">Open on GitHub</a>
    </p>
  {:else}
    {@html data.readmeHtml}
  {/if}
</div>