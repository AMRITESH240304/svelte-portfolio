<script lang="ts">
  import { writable } from 'svelte/store';

  const count = writable(0);
</script>

<div class="border border-gray-800 p-4 rounded">
  <h3 class="text-cyan-400 mb-2">State (Store)</h3>

  <button
    onclick={() => count.update(n => n + 1)}
    class="px-3 py-1 bg-cyan-500 text-black rounded"
  >
    Increment
  </button>

  <p class="mt-2 text-gray-400">
    Count: {$count}
  </p>
</div>