// on va import le useReducer,createContext:creer le context ,useContext:lit les donnees du context
import { useReducer, createContext, useContext } from "react";

// tous le component y sera via le context
const KEY = "7d5c487c";

// creer un context
const CinemaContext = createContext();

const initialState = {
  query: "",
  movieItem: {},
  isOpenDetail: false,
  detailTitle: "", 
};

function reducer(state, action) {
  switch (action.type) {
    case "setQuery":
      return {
        ...state,
        query: action.payload,
      };
    case "setIsOpenDetail":
      return { ...state, isOpenDetail: action.payload };
    case "setDetailTitle":
      return { ...state, detailTitle: action.payload };
    case "setMovieItem":
      return { ...state, movieItem: action.payload };
    default:
      throw new Error("action inconnue");
  }
}
// ici il y a toute la logique reducer doivent etre partage et aussi le component gere les donnees global
export default function CinemaProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { query, isOpenDetail, detailTitle, movieItem } = state;

  // ici on va creer une variable rendre les donnees accessible partout
  const value = {
    query,
    isOpenDetail,
    detailTitle,
    movieItem,
    dispatch,
    KEY,
  };

  // Provider : nous aide a partager les donnees :permet au useContext de fonctionner

  return (
    <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>
  );
}

// est un raccourci propre et sécurisé pour au Context
export function useMovies() {
  const context = useContext(CinemaContext);
  if (context === undefined) {
    throw new Error("useMovies doit être utilisé dans MovieProvider");
  }
  return context;
}
