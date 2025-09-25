import React from 'react';

export default function Post({ post }) {
  if (!post) return <main><h2>Not Found</h2></main>;
  return (
    <article>
      <h1>{post.title}</h1>
      <p><em>{post.excerpt}</em></p>
      <div>{post.body}</div>
    </article>
  );
}
