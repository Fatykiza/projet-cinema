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
    <header className="flex h-[70px] justify-around items-center relative bg-[#FF0000]">
      <div>
        <button className="m-0 text-[20px] border-0 bg-transparent" onClick={handleGoHome}>
          Movies challenge<span>🎬</span>
        </button>
      </div>
      <nav className="flex gap-[30px]">
        {navLink.map((link, i) => (
          <NavLink
            key={i}
            to={`/${link}`}
            className={`text-white block no-underline font-poppins font-normal text-[15px] relative transition-colors duration-500 ease-linear text-center ${index === i ? "font-bold" : ""}`}
            onClick={() => handleClicked(i)}
          >
            {link === ""
              ? "Home"
              : link.charAt(0).toUpperCase() + link.slice(1)}
          </NavLink>
        ))}
      </nav>

      <div className="text-[17px] relative inline-block">
        <input
          id="search"
          placeholder="Search..."
          type="text"
          value={query}
          onChange={handleQueryChange}
          className="bg-white pl-[30px] rounded-[10px] h-[25px] box-border text-[12px] text-black "
        />
        <FaSearch className="absolute left-[8px] top-[13px] pointer-events-none -translate-y-1/2 text-black text-[14px] font-light" />
      </div>
    </header>
  );
}
export default Header;
