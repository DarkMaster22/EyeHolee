
import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";


window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 2000);
  });

const containerMovies = document.getElementById("movie-container");
const containerActors = document.getElementById("actor-container");

let filterCategory = "All";

window.FilterMovies = function(category)
{
    filterCategory = category;
    LoadMovies();
};

async function LoadMovies()
{
  try
  {
    const snapshot = await getDocs(collection(db, "Movies"));

    let movies = [];

    snapshot.forEach(document =>
        {
            movies.push({
                id: document.id,
                ...document.data()
            });
        });

    if (filterCategory != "All")
    {
      movies = movies.filter(movie =>
        movie.category == filterCategory
      );
    }

    if (containerMovies)
    {
      containerMovies.innerHTML = "";

      Object.values(movies).forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
          <img src="${movie.image}" alt="${movie.name}" />
          <h2>${movie.name}</h2>
          <p>${movie.description}</p>
        `;

        card.style.cursor = "pointer";

        card.addEventListener("click", () =>
        {
          window.location.href = `movie.html?id=${movie.name}`;
        });

        containerMovies.appendChild(card);
      });
    }
  }
  catch(error)
  {
    console.error(error);
    alert("Failed to load movies!");
  }
}

if (containerMovies) LoadMovies();

async function LoadActors()
{
  try
  {
    const snapshot = await getDocs(collection(db, "Actors"));

    let actors = [];

    snapshot.forEach(document =>
        {
            actors.push({
                id: document.id,
                ...document.data()
            });
        });

    if (containerActors)
    {
      Object.values(actors).forEach(actor => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
          <img src="${actor.image}" alt="${actor.name}" />
          <h2>${actor.name}</h2>
          <p>${actor.description}</p>
        `;

        containerActors.appendChild(card);
      });
    }
  }
  catch(error)
  {
    console.error(error);
    alert("Failed to load actors!");
  }
}

 if (containerActors) LoadActors();
