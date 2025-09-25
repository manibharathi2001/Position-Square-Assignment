import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../shared/App.jsx';

export function render(url, posts) {
  const appHtml = renderToString(<App url={url} posts={posts} />);
  const preloadedState = { posts };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SSR Blog</title>
</head>
<body>
  <div id="root">${appHtml}</div>
  <script type="module">
    window.__PRELOADED_STATE__ = ${JSON.stringify(preloadedState)};
    import '/src/client/main.jsx';
  </script>
</body>
</html>`;
}
