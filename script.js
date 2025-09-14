// =====================
// Dark Mode Toggle
// =====================
document.getElementById('toggle-theme').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// =====================
// Add Anime to Watchlist
// =====================
document.getElementById('add-btn').addEventListener('click', () => {
  const title = document.getElementById('anime-title').value;
  const episodes = document.getElementById('total-episodes').value;
  const genre = document.getElementById('anime-genre').value;
  const year = document.getElementById('anime-year').value;
  const link = document.getElementById('anime-link').value;

  if (!title || !episodes || !genre || !year || !link) {
    alert("Please fill all fields");
    return;
  }

  const watchlist = document.getElementById('watchlist');
  const item = document.createElement('div');
  item.className = 'anime-item';
  item.innerHTML = `
    <h3>${title}</h3>
    <p>Episodes: ${episodes}</p>
    <p>Genre: ${genre}</p>
    <p>Year: ${year}</p>
    <a href="${link}" target="_blank">Watch</a>
  `;
  watchlist.appendChild(item);
});

// =====================
// Filter Anime
// =====================
document.getElementById('filter-btn').addEventListener('click', () => {
  const genreFilter = document.getElementById('filter-genre').value.toLowerCase();
  const yearFilter = document.getElementById('filter-year').value;

  const items = document.querySelectorAll('.anime-item');
  items.forEach(item => {
    const genre = item.querySelector('p:nth-of-type(2)').textContent.toLowerCase();
    const year = item.querySelector('p:nth-of-type(3)').textContent;

    const matchesGenre = !genreFilter || genre.includes(genreFilter);
    const matchesYear = !yearFilter || year.includes(yearFilter);

    item.style.display = (matchesGenre && matchesYear) ? 'block' : 'none';
  });
});

// =====================
// Clear Filter
// =====================
document.getElementById('clear-filter').addEventListener('click', () => {
  document.getElementById('filter-genre').value = '';
  document.getElementById('filter-year').value = '';

  const items = document.querySelectorAll('.anime-item');
  items.forEach(item => item.style.display = 'block');
});

// =====================
// Comments API (GET)
// =====================
const token = 'YOUR_ACCESS_TOKEN'; // Optional if you need auth

function loadComments(animeId) {
  fetch(`http://localhost:3000/api/animes/${animeId}/comments`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` // remove if not using auth
    }
  })
  .then(res => {
    if (!res.ok) throw new Error('Failed to fetch comments');
    return res.json();
  })
  .then(data => {
    console.log('Fetched comments:', data);
    const commentsDiv = document.getElementById('commentsContainer');
    commentsDiv.innerHTML = '';

    data.forEach(comment => {
      const p = document.createElement('p');
      p.textContent = `${comment.username}: ${comment.text}`;
      commentsDiv.appendChild(p);
    });
  })
  .catch(err => {
    console.error('Fetch error:', err.message);
    alert('Error loading comments: Failed to fetch');
  });
}

window.selectedAnimeId = 1;
loadComments(window.selectedAnimeId);

// =====================
// Poll Voting
// =====================
const pollButtons = document.querySelectorAll('.poll-btn');
const pollResult = document.getElementById('poll-result');

pollButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    pollResult.textContent = `You voted for: ${btn.textContent}`;
  });
});

// =====================
// Copy Watchlist to Clipboard (JSON)
// =====================
document.getElementById('share-watchlist').addEventListener('click', () => {
  const animeElements = document.querySelectorAll('.anime-item');
  const watchlist = [];

  animeElements.forEach(item => {
    const title = item.querySelector('h3').textContent;
    const episodes = item.querySelector('p:nth-of-type(1)').textContent.replace('Episodes: ', '');
    const genre = item.querySelector('p:nth-of-type(2)').textContent.replace('Genre: ', '');
    const year = item.querySelector('p:nth-of-type(3)').textContent.replace('Year: ', '');
    const link = item.querySelector('a').getAttribute('href');

    watchlist.push({ title, episodes, genre, year, link });
  });

  const json = JSON.stringify(watchlist, null, 2);
  navigator.clipboard.writeText(json).then(() => {
    alert("Watchlist JSON copied to clipboard!");
  });
});


