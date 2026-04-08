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
    alert("The ratings have been saved 🎉");
  }

  // Classement des films notés
  const sortedMovies = [...ourMovie]
    .filter(movie => movie.note)
    .sort((a, b) => b.note - a.note);

  return (
    <div className="p-[20px]">
      <h1 className="text-white text-3xl mb-[20px]">Rate your favorite movies!</h1>

      <div className="flex flex-wrap gap-[20px]">
        {ourMovie.map(movie => (
          <div className="border-[1px] border-white text-gray-300 p-[10px] w-[200px] text-center h-[400px] rounded-[20px] mb-[10px]"
            key={movie.imdbID}
          >
            <img
              src={movie.Poster || ""}
              alt={movie.Title}
              className="w-full h-[60%] rounded-[8px] mb-[10px]"
            />

       
            <h3 className="mt-10px mb-0 mx-0 text-15px">{movie.Title}</h3>

            <div className="flex justify-center gap-5px mb-[15px] mt-[10px]">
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
            <p className="mt-0">Note : {localRating[movie.imdbID] || 0}/5</p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSaveNote}
        className="py-[10px] px-[15px] mt-[20px] border-[2px] border-white tex-white bg-white/20 rounded-[10px] ml-[40px]"
      >
        Save notes
      </button>

      <h2 className="mt-[20px] text-2xl">Movie Ranking</h2>
      <ul>
        {sortedMovies.map(movie => (
          <li key={movie.imdbID}>
            <span className="font-jetbrains">{movie.Title}</span> : {movie.note}/5
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RateMovie;