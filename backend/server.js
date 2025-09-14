const express = require('express');
const app = express();  // ✅ THIS LINE DEFINES `app`

app.use(express.json()); // for parsing application/json
// In-memory comments store
let comments = [];

// Add a comment to an anime
app.post('/api/animes/:id/comments', (req, res) => {
  const animeId = parseInt(req.params.id);
  const { user, comment } = req.body;
  if (!user || !comment) return res.status(400).send('User and comment required');

  comments.push({ animeId, user, comment, date: new Date() });
  res.status(201).send('Comment added');
});

// Get comments for an anime
app.get('/api/animes/:id/comments', (req, res) => {
  const animeId = parseInt(req.params.id);
  const animeComments = comments.filter(c => c.animeId === animeId);
  res.json(animeComments);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
// PATCH - Update episodes watched for an anime
app.patch('/api/animes/:id/episodes', (req, res) => {
  const anime = animes.find(a => a.id === parseInt(req.params.id));
  if (!anime) return res.status(404).send('Anime not found');

  const { episodesWatched } = req.body;
  if (typeof episodesWatched !== 'number' || episodesWatched < 0 || episodesWatched > anime.totalEpisodes) {
    return res.status(400).send('Invalid episodesWatched value');
  }

  anime.episodesWatched = episodesWatched;
  res.json(anime);
});
