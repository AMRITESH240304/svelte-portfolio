<script>
  const challenges = [
    {
      name: "mos.sh",
      url: "https://github.com/AMRITESH240304/mos.sh",
      desc: "Built a POSIX-style shell with parsing, piping and process control."
    },
    {
      name: "MOG-",
      url: "https://github.com/AMRITESH240304/MOG-.git-",
      desc: "Implemented a Git-like version control workflow from scratch."
    }
  ];
</script>

<div class="space-y-4">
  <h3 class="text-cyan-400 text-lg font-semibold">CodeCrafters Challenges Solved</h3>

  <div class="grid md:grid-cols-2 gap-4">
    {#each challenges as challenge}
      <a
        href={challenge.url}
        target="_blank"
        rel="noopener noreferrer"
        class="border border-gray-800 p-4 rounded hover:border-cyan-500"
      >
        <h4 class="text-cyan-400">{challenge.name}</h4>
        <p class="text-sm text-gray-400">{challenge.desc}</p>
      </a>
    {/each}
  </div>
</div>