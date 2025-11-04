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
  {
    id: '4',
    slug: 'responsive-typography-guide',
    title: 'A Guide to Responsive Typography with CSS',
    excerpt: 'Learn how to create fluid and responsive typography using modern CSS techniques like clamp() for a seamless user experience across all devices.',
    content: `<p>Creating text that scales beautifully across different screen sizes is a hallmark of modern web design. Forget complex media queries for every breakpoint. With the CSS <code>clamp()</code> function, you can set a font size that grows with the viewport, but doesn't shrink or grow past a minimum and maximum size.</p><h2>How it Works</h2><p>The <code>clamp()</code> function accepts three arguments: a minimum value, a preferred value, and a maximum value.</p><pre><code class="language-css">.title {
  font-size: clamp(2rem, 1rem + 5vw, 4rem);
}</code></pre><p>In this example, the font-size will try to be <code>1rem + 5vw</code>, but will never be smaller than <code>2rem</code> or larger than <code>4rem</code>. This single line of code provides incredible flexibility and responsiveness.</p>`,
    imageId: 'post4',
    date: '2024-07-22',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
  {
    id: '5',
    slug: 'building-a-search-filter-with-react',
    title: 'Building a Dynamic Search Filter in React',
    excerpt: 'A practical guide to creating a client-side search filter component in React using hooks like useState and useMemo for optimal performance.',
    content: `<p>Filtering a list of data based on user input is a very common feature in web applications. Let's build a simple, yet powerful search filter component in React.</p><h2>The Component</h2><p>We'll use the <code>useState</code> hook to manage the search query and <code>useMemo</code> to efficiently filter the data only when the query or the data list changes.</p><pre><code class="language-jsx">import React, { useState, useMemo } from 'react';

function SearchableList({ items }) {
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}</code></pre><p>This component is reusable and performs well, as it avoids re-calculating the filtered list on every render, thanks to <code>useMemo</code>.</p>`,
    imageId: 'post5',
    date: '2024-07-24',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
  {
    id: '6',
    slug: 'getting-started-with-tailwind-css',
    title: 'Getting Started with Tailwind CSS',
    excerpt: 'A beginner-friendly introduction to the utility-first CSS framework that has taken the web development world by storm.',
    content: `<p>Tailwind CSS is a highly customizable, low-level CSS framework that gives you all of the building blocks you need to build bespoke designs without any annoying opinionated styles you have to fight to override.</p><h3>Installation</h3><p>To get started, you install Tailwind CSS via npm:</p><pre><code class="language-bash">npm install -D tailwindcss
npx tailwindcss init</code></pre><h3>Configuration</h3><p>Then, you add the paths to all of your template files in your <code>tailwind.config.js</code> file:</p><pre><code class="language-javascript">module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}</code></pre><p>Now you can start using Tailwind's utility classes to style your content.</p>`,
    imageId: 'project1',
    date: '2024-07-28',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1'
    }
  },
  {
    id: '7',
    slug: 'asynchronous-javascript-with-async-await',
    title: 'Asynchronous JavaScript with async/await',
    excerpt: 'Say goodbye to callback hell and make your asynchronous code cleaner and more readable with async/await.',
    content: `<p>The <code>async</code> and <code>await</code> keywords provide a syntactic sugar on top of Promises, making asynchronous code look and behave a little more like synchronous code.</p><h3>Example</h3><p>Here's a simple example of fetching data from an API.</p><pre><code class="language-javascript">async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

fetchData();</code></pre><p>As you can see, the code is much more linear and easier to follow compared to using raw Promises or callbacks.</p>`,
    imageId: 'project2',
    date: '2024-08-01',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1'
    }
  }
];
