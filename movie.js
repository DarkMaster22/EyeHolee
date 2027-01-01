import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const container = document.getElementById("movie-details");

// Get Movie ID from URL
const params = new URLSearchParams(window.location.search);
const movieID = params.get("id");

async function LoadMovie()
{
    try
    {
        if (!movieID)
            throw new Error("Movie ID is missing!");

        // Load Movie and Actors from Firestore
        const [movieSnapshot, actorsSnapshot] = await Promise.all([
            getDoc(doc(db, "Movies", movieID)),
            getDocs(collection(db, "Actors"))
        ]);

        if (!movieSnapshot.exists())
        {
            container.innerHTML = "<h2>Movie Not Found</h2>";
            return;
        }

        // Get Movie Data
        const movie = movieSnapshot.data();

        // Get Actors Data
        const actors = actorsSnapshot.docs.map(document => ({
            id: document.id,
            ...document.data()
        }));

        // Find Movie Actors
        const movieActors = actors.filter(actor =>
            (movie.actors || []).includes(actor.name)
        );

        // Display Movie
        container.innerHTML = `
            <div class="movie-details">

                <div class="movie-info">

                    <img src="${movie.image}" alt="${movie.name}">

                    <div class="movie-info-content">
                        <h1>${movie.name}</h1>
                        <p>${movie.description}</p>
                    </div>

                </div>

                <div class="movie-actors">

                    <h2>Cast & Crew</h2>

                    <div class="actors-list">

                        ${movieActors.map(actor => `
                            <div class="actor-card">

                                <img src="${actor.image}" alt="${actor.name}">

                                <h3>${actor.name}</h3>

                            </div>
                        `).join("")}

                    </div>

                </div>

                <div class="movie-trailer">
                    <h2>Official Trailer</h2>

                    <iframe
                        width="1024"
                        height="600"
                        src="${movie.trailer}"
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen>
                    </iframe>

                </div>

                <a href="index.html" class="back-button">
                    Back to Movies
                </a>

            </div>
        `;
    }
    catch(error)
    {
        console.error("Firestore Error:", error);
        container.innerHTML = "<h2>Failed to load movie!</h2>";
    }
}

LoadMovie();
