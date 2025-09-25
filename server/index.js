// server/index.js
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const postsPath = path.join(process.cwd(), 'posts.json');

// Load posts from JSON
let posts = JSON.parse(await fs.readFile(postsPath, 'utf8'));

async function startServer() {
  // Create Vite server in SSR mode
  const vite = await createViteServer({
    server: { middlewareMode: 'ssr' },
  });

  // Use Vite's dev middleware
  app.use(vite.middlewares);

  // Catch-all route for SSR
  app.use('*', async (req, res) => {
    try {
      // Dynamically import SSR render function
      const { render } = await vite.ssrLoadModule('/src/server/entry-server.jsx');
      
      // Render the app to string
      const html = render(req.url, posts);
      
      res.status(200)
         .set({ 'Content-Type': 'text/html' })
         .end(html);
    } catch (err) {
      // Fix stack trace for Vite
      vite.ssrFixStacktrace(err);
      console.error(err);
      res.status(500).end(err.message);
    }
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server running: http://localhost:${port}`));
}

// Start the server
startServer();
