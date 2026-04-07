// on va import le useReducer,createContext:creer le context ,useContext:lit les donnees du context
import { useReducer, createContext, useContext } from "react";

// tous le component y sera via le context
const KEY = "7d5c487c";

// creer un context
const CinemaContext = createContext();

const initialState = {
  query: "",
  selectMovie : null,
  ourMovie : [],
};

function reducer(state, action) {
  switch (action.type) {
    case "setQuery":
      return {
        ...state,
        query: action.payload,
      };
      case "setOurMovie" :
        return {...state, ourMovie : action.payload};
      case "addMovie" :
        return{...state ,ourMovie:[ ...state.ourMovie,action.payload]};
      case "setSelectMovie" :
        return{...state, selectMovie : action.payload};
      case "rateMovie" :
        return{...state, ourMovie : [state.ourMovie, action.payload.id, action.payload.note]}
    default:
      throw new Error("action inconnue");
  }
}
// ici il y a toute la logique reducer doivent etre partage et aussi le component gere les donnees global
export default function CinemaProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { query,selectMovie, ourMovie} = state;

  // ici on va creer une variable rendre les donnees accessible partout
  const value = {
    query,
    selectMovie,
    ourMovie,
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
