import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('browse');
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const heroBackgrounds = [
    'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
    'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
    'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
    'https://cdn.myanimelist.net/images/anime/1806/126216l.jpg',
    'https://cdn.myanimelist.net/images/anime/1441/122795l.jpg'
  ];

  useEffect(() => {
    fetchAnime();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % heroBackgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnime = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/anime`);
      setAnimeList(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load anime');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="logo">CRUNCHYROLL</div>
            <div className="nav-links">
              <a href="#" className={activeTab === 'browse' ? 'active' : ''} onClick={() => setActiveTab('browse')}>Browse</a>
              <a href="#" onClick={() => setActiveTab('manga')}>Manga</a>
              <a href="#" onClick={() => setActiveTab('games')}>Games</a>
              <a href="#" onClick={() => setActiveTab('news')}>News</a>
            </div>
          </div>
          <div className="nav-right">
            <input type="search" placeholder="Search" className="search-input" />
            <button className="premium-btn">TRY FREE PREMIUM</button>
            <button className="login-btn">LOG IN</button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-background">
          {heroBackgrounds.map((bg, index) => (
            <div
              key={index}
              className={`hero-bg-image ${index === currentBgIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${bg})` }}
            />
          ))}
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">NEW EPISODE</div>
          <h1 className="hero-title">Watch the Latest Episodes</h1>
          <p className="hero-description">Stream thousands of anime episodes and movies</p>
          <div className="hero-buttons">
            <button className="btn-primary">START WATCHING</button>
            <button className="btn-secondary">VIEW DETAILS</button>
          </div>
        </div>
      </section>
      
      <main className="content">
        <div className="section-header">
          <h2>Popular This Season</h2>
          <a href="#" className="view-all">View All →</a>
        </div>
        <div className="anime-grid">
          {animeList.map(anime => (
            <div key={anime.id} className="anime-card">
              <div className="card-image">
                <img src={anime.thumbnail} alt={anime.title} />
                <div className="card-overlay">
                  <button className="play-btn">▶</button>
                </div>
                <div className="episode-badge">{anime.episodes} Episodes</div>
              </div>
              <div className="card-content">
                <h3>{anime.title}</h3>
                <div className="card-meta">
                  <span className="genre">{anime.genre}</span>
                  <span className="rating">★ 4.8</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="section-header" style={{marginTop: '4rem'}}>
          <h2>Continue Watching</h2>
          <a href="#" className="view-all">View All →</a>
        </div>
        <div className="anime-grid">
          {animeList.slice(0, 4).map(anime => (
            <div key={`continue-${anime.id}`} className="anime-card">
              <div className="card-image">
                <img src={anime.thumbnail} alt={anime.title} />
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '45%'}}></div>
                </div>
                <div className="card-overlay">
                  <button className="play-btn">▶</button>
                </div>
              </div>
              <div className="card-content">
                <h3>{anime.title}</h3>
                <div className="card-meta">
                  <span className="episode-info">S1 E5</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Navigation</h4>
            <a href="#">Browse Popular</a>
            <a href="#">Simulcasts</a>
            <a href="#">Release Calendar</a>
          </div>
          <div className="footer-section">
            <h4>Connect With Us</h4>
            <a href="#">YouTube</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
          </div>
          <div className="footer-section">
            <h4>Account</h4>
            <a href="#">Create Account</a>
            <a href="#">Login</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Crunchyroll. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
