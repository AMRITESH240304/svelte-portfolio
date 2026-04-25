<script>
  const orgs = [
    { name: "Meshery", url: "https://github.com/meshery" },
    { name: "Rizin", url: "https://github.com/rizinorg" },
    { name: "PocketPaw", url: "https://github.com/pocketpaw" }
  ];
</script>

<div class="space-y-4">
  {#each orgs as org}
    <a
      href={org.url}
      target="_blank"
      class="block border border-gray-800 p-4 rounded hover:border-cyan-500"
    >
      {org.name}
    </a>
  {/each}
</div>