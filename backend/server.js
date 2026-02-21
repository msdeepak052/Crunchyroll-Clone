const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock anime data with anime-style artwork
const animeList = [
  { 
    id: 1, 
    title: 'Attack on Titan', 
    genre: 'Action', 
    episodes: 75, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg'
  },
  { 
    id: 2, 
    title: 'Demon Slayer', 
    genre: 'Action', 
    episodes: 44, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg'
  },
  { 
    id: 3, 
    title: 'My Hero Academia', 
    genre: 'Action', 
    episodes: 113, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg'
  },
  { 
    id: 4, 
    title: 'One Piece', 
    genre: 'Adventure', 
    episodes: 1000, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg'
  },
  { 
    id: 5, 
    title: 'Jujutsu Kaisen', 
    genre: 'Action', 
    episodes: 24, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg'
  },
  { 
    id: 6, 
    title: 'Tokyo Revengers', 
    genre: 'Drama', 
    episodes: 24, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1839/122012.jpg'
  },
  { 
    id: 7, 
    title: 'Spy x Family', 
    genre: 'Comedy', 
    episodes: 25, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1441/122795.jpg'
  },
  { 
    id: 8, 
    title: 'Chainsaw Man', 
    genre: 'Action', 
    episodes: 12, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg'
  },
  { 
    id: 9, 
    title: 'Naruto Shippuden', 
    genre: 'Action', 
    episodes: 500, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1565/111305.jpg'
  },
  { 
    id: 10, 
    title: 'Death Note', 
    genre: 'Thriller', 
    episodes: 37, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/9/9453.jpg'
  },
  { 
    id: 11, 
    title: 'Fullmetal Alchemist', 
    genre: 'Adventure', 
    episodes: 64, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/1223/96541.jpg'
  },
  { 
    id: 12, 
    title: 'Sword Art Online', 
    genre: 'Fantasy', 
    episodes: 96, 
    thumbnail: 'https://cdn.myanimelist.net/images/anime/11/39717.jpg'
  }
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Get all anime
app.get('/api/anime', (req, res) => {
  res.json(animeList);
});

// Get anime by ID
app.get('/api/anime/:id', (req, res) => {
  const anime = animeList.find(a => a.id === parseInt(req.params.id));
  if (anime) {
    res.json(anime);
  } else {
    res.status(404).json({ error: 'Anime not found' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server running on port ${PORT}`);
});
