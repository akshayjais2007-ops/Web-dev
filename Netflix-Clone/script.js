const heroEl = document.getElementById("hero");
const rowsEl = document.getElementById("rows");
const resultsEl = document.getElementById("searchResults");
const titleEl = document.getElementById("resultsTitle");
const gridEl = document.getElementById("resultsGrid");
const inputEl = document.getElementById("searchInput");

function createCard(movie) {
    return `
        <a href="movie.html?id=${movie.id}" class="card">
            <img src="images/${movie.poster}" alt="${movie.title}" loading="lazy">
            <p>${movie.title}</p>
        </a>`;
}

function createRow(title, list) {
    if (list.length === 0) return "";

    return `
        <section class="row">
            <h2>${title}</h2>
            <div class="row-cards">
                ${list.map(createCard).join("")}
            </div>
        </section>`;
}

function showHero() {
    const movie = movies[0];
    heroEl.style.backgroundImage = `url("images/${movie.banner}")`;
    heroEl.innerHTMLTML = `
        <div class="hero-content">
            <h1>${movie.title}</h1>
            <p>${movie.description}</p>
            <a class="btn btn-white" href="movie.html?id=${movie.id}">
                <img src="images/play.svg" alt=""> Play
            </a>
        </div>`;
}

function showRows() {
    rowsEl.innerHTML =
        createRow("Trending Now", movies.filter(movie => movie.trending)) +
        createRow("Sci-Fi", movies.filter(movie => movie.genre === "Sci-Fi")) +
        createRow("Drama", movies.filter(movie => movie.genre === "Drama")) +
        createRow("Comedy", movies.filter(movie => movie.genre === "Comedy"));
}

function searchMovies(query) {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
        resultsEl.classList.add("hidden");
        heroEl.classList.remove("hidden");
        rowsEl.classList.remove("hidden");
        return;
    }

    const matches = movies.filter(movie =>
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.genre.toLowerCase().includes(normalizedQuery)
    );

    titleEl.textContent = matches.length
        ? `Search results for "${query.trim()}"`
        : `No results for "${query.trim()}"`;
    gridEl.innerHTML = matches.map(createCard).join("");

    heroEl.classList.add("hidden");
    rowsEl.classList.add("hidden");
    resultsEl.classList.remove("hidden");
}

showHero();
showRows();
resultsEl.classList.add("hidden");
inputEl.addEventListener("input", event => searchMovies(event.target.value));



//filter, map , foreach , arrow function