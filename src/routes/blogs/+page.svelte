<script lang="ts">
  import { blogs } from '$lib/blog/data';
  import BlogCard from '$lib/components/BlogCard.svelte';
</script>

<div class="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {#each blogs as blog}
    <BlogCard {blog} />
  {/each}
</div>