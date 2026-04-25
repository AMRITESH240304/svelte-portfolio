<script lang="ts">
  let a = $state(2);
  let b = $state(3);

  const sum = $derived(a + b);
</script>

<div class="border border-gray-800 p-4 rounded">
  <h3 class="text-cyan-400 mb-2">Reactivity</h3>

  <input type="number" bind:value={a} class="bg-gray-800 p-1 mr-2 w-16" />
  <input type="number" bind:value={b} class="bg-gray-800 p-1 w-16" />

  <p class="mt-2 text-gray-400">Sum: {sum}</p>
</div>