import { useEffect, useState } from "react";
import MovieElement from "../components/MovieElement";
// import Button from "../components/Button";
import { useMovies } from "../components/CinemaContext";

function MovieList() {
  const { query, KEY, dispatch,ourMovie } = useMovies();
  const [movies, setMovies] = useState([]);
  //tableau pour afficher les films par defaut quand l'input est vide
  const keyWords = ["the", "love", "war", "life", "man"];
  //choisir un mot-cle une seule fois de facon aleatoire
  const [choiceKey] = useState(
    keyWords[Math.floor(Math.random() * keyWords.length)],
  );
  //on cree un state qui va gerer la selection des films
  const [selectMovie, setSelectMovie] = useState(null);

  useEffect(
    function () {
      async function fetchData() {
        //on affiche les films tapes dans la recherche sinon on affiche les films par defaut
        const searchValue = query ? query : choiceKey;
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&s=${searchValue}`,
        );
        const data = await res.json();
        setMovies(data.Search || []);
      }
      fetchData();
    },
    [query, choiceKey],
  );


  function handleAddMovie(movie) {
    const exist = ourMovie.some((m) => m.imdbID === movie.imdbID);
    if(exist) return;
    dispatch({ type: "addMovie", payload: movie });
  }
  return (
    <>
      <ul className="list-movies">
        {movies?.map((movie, i) => (
          <li key={movie.imdbID} className="movie-card" onClick={() => setSelectMovie(movie)}>
            <MovieElement movie={movie} i={i}  />
            {/* <Button handleEvent={handleAddMovie} i={i}>Add</Button> */}
          </li>
        ))}
      </ul>
      {selectMovie && (
        <button className = "btn-add" onClick={() => handleAddMovie(selectMovie)}>Add</button>
      )}
    </>
  );
}
export default MovieList;
