// lib/blog/data.ts
export type Blog = {
  title: string;
  description: string;
  date: string;
  tag: string;
  image: string;
  url: string;
};

export const blogs: Blog[] = [
  {
    title: "Making HTTP Requests in Swift",
    description: "Learn how to handle HTTP networking in Swift with practical examples.",
    date: "Medium",
    tag: "Swift",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*4qGcspIK6YFS1xBPgkBj4A.png",
    url: "https://medium.com/@amriteshk778/making-http-requests-in-swift-3c63ce275e49"
  },
  {
    title: "Swift on Servers",
    description: "Exploring server-side Swift and how it can be used beyond iOS.",
    date: "Dev.to",
    tag: "Backend",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fsg0g3bprr7b8svik05zx.png",
    url: "https://dev.to/amritesh240304/swift-on-servers-m46"
  },
  {
    title: "Graph-Based Semantic Memory",
    description: "From flat files to intelligent memory systems using graph-based design.",
    date: "Dev.to",
    tag: "AI",
    image: "https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fln6n42lfs5zhallw4ttg.png",
    url: "https://dev.to/amritesh240304/from-flat-files-to-a-living-memory-building-graph-based-semantic-memory-for-pocketpaw-5cp8"
  }
];