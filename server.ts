import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // YouTube API integration to fetch video details
  app.get("/api/youtube/video/:id", async (req, res) => {
    const videoId = req.params.id;
    // Fallback to the provided key if env variable is missing
    const apiKey = process.env.YOUTUBE_API_KEY || "AIzaSyAyvTPCu3kuvoAJ6sEEhhPjNdGz7kjXiwY";
    
    if (!apiKey) {
      return res.status(500).json({ error: "YOUTUBE_API_KEY is not configured on the server." });
    }

    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${apiKey}`);
      const data = await response.json();
      
      if (data.items && data.items.length > 0) {
        res.json(data.items[0]);
      } else {
        res.status(404).json({ error: "Video not found", raw: data });
      }
    } catch (error) {
      console.error("YouTube API Error:", error);
      res.status(500).json({ error: "Failed to fetch video details from YouTube" });
    }
  });

  // YouTube API integration to search for a trailer
  app.get("/api/youtube/search", async (req, res) => {
    const query = req.query.q as string;
    const apiKey = process.env.YOUTUBE_API_KEY || "AIzaSyAyvTPCu3kuvoAJ6sEEhhPjNdGz7kjXiwY";
    
    if (!apiKey) {
      return res.status(500).json({ error: "YOUTUBE_API_KEY is not configured on the server." });
    }
    
    if (!query) {
      return res.status(400).json({ error: "Search query 'q' is required" });
    }

    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=1&key=${apiKey}`);
      const data = await response.json();
      
      if (data.items && data.items.length > 0) {
        res.json(data.items[0]);
      } else {
        res.status(404).json({ error: "No videos found" });
      }
    } catch (error) {
      console.error("YouTube API Error:", error);
      res.status(500).json({ error: "Failed to search for videos" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
