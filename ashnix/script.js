const apiKey = "67b1e1dc89756b9640d56adf46af5183"; // Replace with your real API key
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

// Fetch movies from TMDb API
async function fetchMovies(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

// Display movies in a given container
function displayMovies(containerId, movies) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  movies.forEach(movie => {
    if (movie.poster_path) {
      const movieCard = document.createElement('div');
      movieCard.className = 'movie';
      movieCard.innerHTML = `
        <img src="${imageBaseUrl + movie.poster_path}" alt="${movie.title}" title="${movie.title}" />
      `;
      container.appendChild(movieCard);
    }
  });
}

// Fetch and display both categories
async function loadAllMovies() {
  const trendingURL = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;
  const topRatedURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`;

  const trendingMovies = await fetchMovies(trendingURL);
  const topRatedMovies = await fetchMovies(topRatedURL);

  displayMovies('movieContainer', trendingMovies);
  displayMovies('topPicksContainer', topRatedMovies);

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      const filteredTrending = trendingMovies.filter(movie =>
        movie.title && movie.title.toLowerCase().includes(query)
      );
      const filteredTop = topRatedMovies.filter(movie =>
        movie.title && movie.title.toLowerCase().includes(query)
      );
      displayMovies('movieContainer', filteredTrending);
      displayMovies('topPicksContainer', filteredTop);
    });
  }
}

// Initialize everything
loadAllMovies();
