<script lang="ts">
  const groups = [
    {
      title: 'Backend',
      items: [
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'WebSockets', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' }
      ]
    },
    {
      title: 'Frontend',
      items: [
        { name: 'SvelteKit', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg' },
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' }
      ]
    },
    {
      title: 'Systems',
      items: [
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
        { name: 'Shell', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
        { name: 'Custom VCS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' }
      ]
    },
    {
      title: 'Cloud & Infra',
      items: [
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'AWS EC2', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'ECS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'IaC', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg' }
      ]
    },
    {
      title: 'AI / Agents',
      items: [
        { name: 'LangChain', icon: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4' },
        { name: 'LangGraph', icon: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4' },
        { name: 'LiveKit', icon: 'https://avatars.githubusercontent.com/u/69438863?s=200&v=4' }
      ]
    }
  ];
</script>

<div class="grid md:grid-cols-2 gap-6">
  {#each groups as group}
    <div class="border border-gray-800 p-4 rounded">
      <h3 class="text-cyan-400 mb-3">{group.title}</h3>
      <div class="flex flex-wrap gap-2">
        {#each group.items as item}
          <span class="px-2 py-1 bg-gray-800 text-sm rounded inline-flex items-center gap-2">
            <img src={item.icon} alt={item.name} class="h-4 w-4" loading="lazy" />
            {item.name}
          </span>
        {/each}
      </div>
    </div>
  {/each}
</div>