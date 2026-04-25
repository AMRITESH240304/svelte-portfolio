<script>
  const tools = [
    "Codex",
    "GitHub Copilot",
    "Claude"
  ];
</script>

<div class="flex flex-wrap gap-2">
  {#each tools as tool}
    <span class="px-3 py-1 bg-gray-800 rounded">
      {tool}
    </span>
  {/each}
</div>