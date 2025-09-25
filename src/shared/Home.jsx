import React from 'react';

export default function Home({ posts }) {
  return (
    <main>
      <h1>My SSR Blog</h1>
      <ul>
        {posts.map(p => (
          <li key={p.id}>
            <a href={`/posts/${p.id}`}>{p.title}</a>
            <p>{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
