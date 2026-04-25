<script lang="ts">
  let { time }: { time: string } = $props();
</script>

<div class="border border-gray-800 p-4 rounded">
  <h3 class="text-cyan-400 mb-2">SSR Data</h3>
  <p class="text-gray-400 text-sm">
    Server time: {time}
  </p>
</div>