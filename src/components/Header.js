import { useState } from "react";
import { useMovies } from "./CinemaContext";
import { NavLink,useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";


const navLink = ["", "movieList", "ourMovieList", "detailMovie","rateMovie"];


function Header() {
  const { query, dispatch } = useMovies();
  const [index, setIndex] = useState(null);
  const navigate = useNavigate();
  function handleClicked(i) {
    setIndex(i);
  }
  function handleQueryChange(e) {
    dispatch({ type: "setQuery", payload: e.target.value });
  }

  function handleGoHome(e){
      e.preventDefault();
      navigate ("/");
  }

  return (
    <header className="container-header">
      <div>
        <button className="button-header" onClick={handleGoHome}>
          Movies challenge<span>🎬</span>
        </button>
      </div>
      <nav className="navigation">
        {navLink.map((link, i) => (
          <NavLink
            key={i}
            to={`/${link}`}
            className={`menuLink ${index === i ? "active" : ""}`}
            onClick={() => handleClicked(i)}
          >
            {link === ""
              ? "Home"
              : link.charAt(0).toUpperCase() + link.slice(1)}
          </NavLink>
        ))}
      </nav>

      <div className="search">
        <input
          id="search"
          placeholder="Search..."
          type="text"
          value={query}
          onChange={handleQueryChange}
        
        />
        <FaSearch className="icons" />
      </div>
    </header>
  );
}
export default Header;
