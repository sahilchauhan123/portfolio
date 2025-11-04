export type Project = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  tags: string[];
  link: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageId: string;
  date: string;
  author: {
    name: string;
    avatarId: string;
  };
};

export const projects: Project[] = [
  {
    id: '1',
    title: 'QuantumLeap AI',
    description: 'A cutting-edge machine learning platform for data analysis and prediction, built with Python and React.',
    imageId: 'project1',
    tags: ['React', 'Python', 'Machine Learning'],
    link: '#',
  },
  {
    id: '2',
    title: 'Nova Design System',
    description: 'A comprehensive design system for a suite of enterprise applications, ensuring brand consistency and developer efficiency.',
    imageId: 'project2',
    tags: ['Figma', 'Storybook', 'TypeScript'],
    link: '#',
  },
  {
    id: '3',
    title: 'EcoRoute',
    description: 'A mobile app that helps users find the most eco-friendly routes for their commute, reducing carbon footprint.',
    imageId: 'project3',
    tags: ['React Native', 'Node.js', 'Google Maps API'],
    link: '#',
  },
    {
    id: '4',
    title: 'CyberGuard',
    description: 'A security dashboard for real-time threat monitoring and incident response. Built with Vue.js and D3.js.',
    imageId: 'project4',
    tags: ['Vue.js', 'D3.js', 'Cybersecurity'],
    link: '#',
  },
];

export const posts: Post[] = [
  {
    id: '1',
    slug: 'mastering-server-components',
    title: 'Mastering React Server Components',
    excerpt: 'A deep dive into the future of React, exploring how Server Components are changing the way we build web applications.',
    content: `<p>React Server Components (RSCs) are a new architecture that allows developers to build applications that span the server and client, combining the rich interactivity of client-side apps with the improved performance of traditional server rendering.</p><p>In this post, we'll cover:</p><ul><li>What Server Components are and why they matter.</li><li>The differences between Server, Client, and Shared Components.</li><li>A practical guide to refactoring a Next.js app to use RSCs.</li></ul><p>By the end, you'll have a solid understanding of this powerful new paradigm and be ready to leverage it in your own projects.</p>`,
    imageId: 'post1',
    date: '2024-07-20',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
  {
    id: '2',
    slug: 'the-art-of-minimalist-design',
    title: 'The Art of Minimalist Design in UI/UX',
    excerpt: 'Discover the principles of minimalist design and how to apply them to create clean, intuitive, and beautiful user interfaces.',
    content: `<p>Minimalism is not just about removing elements; it's about making intentional choices to enhance usability and focus on what truly matters. A minimalist approach can lead to faster load times, easier maintenance, and a more enjoyable user experience.</p><h2>Key principles include:</h2><ol><li><strong>Negative Space:</strong> Using whitespace to create balance and guide the user's eye.</li><li><strong>Limited Color Palette:</strong> Choosing a few colors to create a cohesive and non-distracting visual language.</li><li><strong>Simple Typography:</strong> Selecting clean, legible fonts that enhance readability.</li></ol><p>We will explore case studies from popular apps that have successfully implemented these principles.</p>`,
    imageId: 'post2',
    date: '2024-07-15',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
    {
    id: '3',
    slug: 'demystifying-webassembly',
    title: 'WebAssembly: The Next Frontier',
    excerpt: 'WebAssembly (Wasm) is opening up new possibilities for web applications by enabling near-native performance. Let\'s explore what it is and how to get started.',
    content: `<p>WebAssembly is a binary instruction format for a stack-based virtual machine. Wasm is designed as a portable compilation target for programming languages, enabling deployment on the web for client and server applications.</p><h3>Getting Started</h3><p>This post explains how you can compile code from languages like C++, Rust, and Go into WebAssembly and run it in the browser, unlocking performance that was previously unattainable with JavaScript alone. We'll walk through a simple example using Rust and wasm-pack.</p>`,
    imageId: 'post3',
    date: '2024-07-10',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
];
