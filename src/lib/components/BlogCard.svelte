<script lang="ts">
  type Blog = {
    title: string;
    description: string;
    date: string;
    tag: string;
    image: string;
    url: string;
  };

  let { blog }: { blog: Blog } = $props();
</script>

<a
  href={blog.url}
  target="_blank"
  class="block bg-[#0B1220] rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/40 transition"
>
  <img src={blog.image} alt="" class="w-full h-56 object-cover" />

  <div class="p-5 space-y-3">
    <div class="flex items-center gap-3 text-sm text-gray-400">
      <span>{blog.date}</span>
      <span class="px-3 py-1 bg-white/10 rounded-full text-xs">
        {blog.tag}
      </span>
    </div>

    <h2 class="text-xl font-semibold text-white">
      {blog.title}
    </h2>

    <p class="text-gray-400 text-sm line-clamp-3">
      {blog.description}
    </p>
  </div>
</a>