import { useState, useEffect } from "react";
import { useMovies } from "../components/CinemaContext";
import SvgEtoile from "../components/SvgEtoile";

function RateMovie() {
  const { ourMovie, dispatch } = useMovies();
  const [localRating, setLocalRating] = useState({});

  // Initialiser localRating avec les notes existantes
  useEffect(() => {
    const initialRatings = {};
    ourMovie.forEach(movie => {
      if (movie.note) {
        initialRatings[movie.imdbID] = movie.note;
      }
    });
    setLocalRating(initialRatings);
  }, [ourMovie]);

  // Sauvegarder les notes dans le Context
  function handleSaveNote() {
    const updatedMovies = ourMovie.map(movie => {
      if (localRating[movie.imdbID] !== undefined) {
        return { ...movie, note: localRating[movie.imdbID] };
      }
      return movie;
    });
    dispatch({ type: "setOurMovie", payload: updatedMovies });
    alert("Les notes ont été enregistrées !");
  }

  // Classement des films notés
  const sortedMovies = [...ourMovie]
    .filter(movie => movie.note)
    .sort((a, b) => b.note - a.note);

  return (
    <div className="rate-movie-page" style={{ padding: "20px" }}>
      <h1>Rate your favorite movies!</h1>

      <div className="movies-to-rate" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {ourMovie.map(movie => (
          <div
            key={movie.imdbID}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              width: "200px",
              textAlign: "center",
              height : "400px",
            }}
          >
            {/* Photo du film */}
            <img
              src={movie.Poster || ""}
              alt={movie.Title}
              style={{ width: "100%", height: "50%", borderRadius: "8px" }}
            />

            {/* Titre du film */}
            <h3 style={{ margin: "10px 0 0",fontSize: "15px" }}>{movie.Title}</h3>

            {/* Étoiles pour la note */}
            <div style={{ display: "flex", justifyContent: "center", gap: "5px", marginTop: "0px", marginBottom: "0px" }}>
              {Array.from({ length: 5 }, (_, i) => (
                <SvgEtoile
                  key={i}
                  indexStar={i}
                  rating={localRating[movie.imdbID] || 0}
                  onRating={rating =>
                    setLocalRating(prev => ({ ...prev, [movie.imdbID]: rating }))
                  }
                />
              ))}
            </div>

            {/* Note actuelle */}
            <p style={{marginTop: 0}}>Note : {localRating[movie.imdbID] || 0}/5</p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSaveNote}
        style={{ padding: "10px 15px", marginTop: "20px", border: "2px solid white" , color: "white", backgroundColor: "green"}}
      >
        Enregistrer les notes
      </button>

      <h2 style={{ marginTop: "40px" }}>Classement des films :</h2>
      <ul>
        {sortedMovies.map(movie => (
          <li key={movie.imdbID}>
            {movie.Title} - {movie.note}/5
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RateMovie;