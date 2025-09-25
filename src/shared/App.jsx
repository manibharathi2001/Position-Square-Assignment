// src/shared/App.jsx
import React from 'react';
import Home from './Home.jsx';
import Post from './Post.jsx';

export default function App({ url, posts }) {
  if (url.startsWith('/posts/')) {
    const id = url.split('/posts/')[1];
    const post = posts.find(p => p.id === id);
    return <Post post={post} />;
  }
  return <Home posts={posts} />;
}
