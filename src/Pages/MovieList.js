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
    <div className="relative">
      <ul className="grid grid-cols-6 grid-rows-auto justify-center mx-[20px] my-[20px] items-start gap-[10px]">
        {movies?.map((movie, i) => (
          <li key={movie.imdbID} className="cursor-pointer transition-all duration-250 ease-in-out" onClick={() => setSelectMovie(movie)}>
            <MovieElement movie={movie} i={i}  />
          </li>
        ))}
      </ul>
      {selectMovie && (
        <button className = "absolute bottom-[120px] right-[280px] border-2 border-white bg-white/20 text-white py-[10px] px-[35px] text-[17px] rounded-[20px] cursor-pointer" 
          onClick={() => handleAddMovie(selectMovie)}>Add</button>
      )}
    </div>
  );
}
export default MovieList;
