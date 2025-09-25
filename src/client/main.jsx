import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from '../shared/App.jsx';

const preloaded = window.__PRELOADED_STATE__ || { posts: [] };

hydrateRoot(
  document.getElementById('root'),
  <App url={window.location.pathname} posts={preloaded.posts} />
);
