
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
    id: '8',
    slug: 'react-native-heads-up-notifications',
    title: 'Heads-Up Notifications in React Native with Firebase & Notifee',
    excerpt: 'A comprehensive guide to implementing and handling heads-up (high priority) notifications in React Native for both Android and iOS using Firebase Cloud Messaging and Notifee.',
    content: `<p>Heads-up notifications are a special type of push notification that appears as a floating window at the top of the screen, allowing users to interact with it without leaving their current app. They are crucial for high-priority events like incoming calls, alarms, or urgent messages. In this guide, we'll walk through setting up and handling these notifications in a React Native app.</p>
    
    <h2>The Tech Stack</h2>
    <ul>
      <li><b>React Native:</b> The core framework for our mobile app.</li>
      <li><b>Firebase Cloud Messaging (FCM):</b> The backbone for our push notification infrastructure. It's reliable, cross-platform, and free.</li>
      <li><b>Notifee:</b> A powerful library for displaying and managing notifications locally on the device. While FCM delivers the message, Notifee gives us fine-grained control over how it's presented.</li>
    </ul>

    <h2>Step 1: Setting up Firebase</h2>
    <p>Before you can send notifications, you need a Firebase project. Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">Firebase Console</a>, create a new project, and register your iOS and Android apps. Follow the setup instructions to add the necessary configuration files (<code>google-services.json</code> for Android and <code>GoogleService-Info.plist</code> for iOS) to your React Native project.</p>
    <p>Next, install the React Native Firebase packages:</p>
    <pre><code class="language-bash"># Install the core app package
npm install --save @react-native-firebase/app

# Install the messaging package
npm install --save @react-native-firebase/messaging

# For iOS, update your Pods
cd ios && pod install</code></pre>

    <h2>Step 2: Integrating Notifee</h2>
    <p>Notifee will handle the presentation of our notifications. It gives us the power to create channels, set priority, and customize the notification's appearance.</p>
    <pre><code class="language-bash"># Install Notifee
npm install --save @notifee/react-native</code></pre>

    <h2>Step 3: Handling Incoming Notifications</h2>
    <p>The key to heads-up notifications is handling the incoming FCM message and telling the system it's high priority. We'll set up a background message handler in our app's entry point, typically <code>index.js</code>.</p>
    <pre><code class="language-jsx">import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
  await onDisplayNotification(remoteMessage);
});

async function onDisplayNotification(remoteMessage) {
  // Request permissions (required for iOS)
  await notifee.requestPermission();

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'important',
    name: 'Important Notifications',
    sound: 'default',
    importance: AndroidImportance.HIGH, // This is the key for heads-up notifications
  });

  // Display a notification
  await notifee.displayNotification({
    title: remoteMessage.notification.title,
    body: remoteMessage.notification.body,
    android: {
      channelId,
      importance: AndroidImportance.HIGH, // And again here
      pressAction: {
        id: 'default',
      },
    },
    ios: {
      // For iOS, heads-up notifications are controlled by the 'critical' property
      // and the payload sent from FCM.
      sound: 'default',
      foregroundPresentationOptions: {
        alert: true,
        badge: true,
        sound: true,
      },
    }
  });
}

AppRegistry.registerComponent(appName, () => App);
</code></pre>
    <p>In the code above, setting <code>AndroidImportance.HIGH</code> is what tells Android to display the notification as a heads-up banner.</p>

    <h2>Step 4: Sending a High-Priority Message from FCM</h2>
    <p>Displaying a heads-up notification isn't just about client-side code. The server sending the message must also flag it as high priority.</p>
    <h3>For Android</h3>
    <p>When sending a message via the FCM API, set the <code>priority</code> to <code>high</code> in the Android-specific config.</p>
    <pre><code class="language-json">{
  "message": {
    "token": "DEVICE_FCM_TOKEN",
    "notification": {
      "title": "Incoming Call",
      "body": "Alex is calling you."
    },
    "android": {
      "priority": "high"
    },
    "data": {
      "custom_key": "custom_value"
    }
  }
}</code></pre>
    <h3>For iOS</h3>
    <p>For iOS, you need to set the <code>apns-priority</code> header to <code>10</code> (the highest) and include the <code>sound</code> key in the APNs payload.</p>
    <pre><code class="language-json">{
  "message": {
    "token": "DEVICE_FCM_TOKEN",
    "apns": {
      "headers": {
        "apns-priority": "10"
      },
      "payload": {
        "aps": {
          "alert": {
            "title": "Incoming Call",
            "body": "Alex is calling you."
          },
          "sound": "default"
        }
      }
    }
  }
}</code></pre>
    <p>By combining the high-priority server-side payload with Notifee's high-importance channel on the client, you can reliably trigger heads-up notifications across both platforms.</p>
    
    <h2>Conclusion</h2>
    <p>Heads-up notifications are a powerful tool for engaging users with time-sensitive information. By leveraging Firebase Cloud Messaging for delivery and Notifee for presentation, you can build a robust and highly customizable notification system in your React Native application. Remember to use them sparingly to avoid disrupting the user experience.</p>`,
    imageId: 'post-notifee',
    date: '2024-08-05',
    author: {
      name: 'Alex Coder',
      avatarId: 'author1',
    },
  },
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
