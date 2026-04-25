<script lang="ts">
  import { blogs } from '$lib/blog/data';
  import StateDemo from '$lib/components/demo/StateDemo.svelte';
  import ReactivityDemo from '$lib/components/demo/ReactivityDemo.svelte';
  import SSRDemo from '$lib/components/demo/SSRDemo.svelte';
  import FormDemo from '$lib/components/demo/FormDemo.svelte';

  const featuredProjects = [
    {
      name: "PocketPaw",
      desc: "Graph-based semantic memory system",
      link: "/projects"
    },
    {
      name: "mos.sh",
      desc: "Custom shell built from scratch",
      link: "/projects/mos.sh"
    },
    {
      name: "MOG",
      desc: "Custom version control system",
      link: "/projects/MOG-.git-"
    }
  ];
  
  let { data } = $props();
</script>

<div class="p-8 space-y-16">
  <section class="space-y-4">
    <h1 class="text-4xl md:text-6xl font-bold">
      Amritesh Kumar
    </h1>

    <p class="text-xl text-gray-400">
      Backend / Systems Developer
    </p>

    <p class="text-gray-500 max-w-2xl">
      I build scalable systems, AI agents, and developer tools.
      Focused on performance, clean architecture, and real-world impact.
    </p>

    <div class="flex gap-4 pt-4">
      <a href="/projects"
         class="px-5 py-2 bg-cyan-500 text-black rounded">
        View Projects
      </a>

      <a href="/about"
         class="px-5 py-2 border border-gray-700 rounded">
        About Me
      </a>
    </div>
  </section>

  <section class="space-y-6">
    <h2 class="text-2xl font-semibold">Featured Work</h2>

    <div class="grid md:grid-cols-3 gap-4">
      {#each featuredProjects as p}
        <a href={p.link}
           class="border border-gray-800 p-4 rounded hover:border-cyan-500">
          <h3 class="text-cyan-400">{p.name}</h3>
          <p class="text-sm text-gray-400">{p.desc}</p>
        </a>
      {/each}
    </div>
  </section>

  <section class="space-y-6">
    <h2 class="text-2xl font-semibold">Latest Blogs</h2>

    <div class="grid md:grid-cols-3 gap-4">
      {#each blogs.slice(0, 3) as blog}
        <a href={blog.url} target="_blank"
           class="border border-gray-800 p-4 rounded hover:border-cyan-500">
          <h3 class="text-white">{blog.title}</h3>
          <p class="text-sm text-gray-400 line-clamp-2">
            {blog.description}
          </p>
        </a>
      {/each}
    </div>
  </section>

  <section class="space-y-6">
  <h2 class="text-2xl font-semibold">SvelteKit in Action</h2>

    <div class="grid md:grid-cols-2 gap-6">
      <StateDemo />
      <ReactivityDemo />
      <SSRDemo time={data.time} />
      <FormDemo />
    </div>
  </section>

  <section class="space-y-4">
    <h2 class="text-2xl font-semibold">Let’s build something</h2>

    <div class="flex gap-4">
      <a href="https://github.com/AMRITESH240304"
         target="_blank"
         class="px-4 py-2 bg-gray-800 rounded">
        GitHub
      </a>

      <a href="/about"
         class="px-4 py-2 border border-gray-700 rounded">
        More about me
      </a>
    </div>
  </section>

</div>