import Header from "./components/Header";
import Main from "./components/Main";
import MovieList from "./components/MovieList";
import OurMovieList from "./components/OurMovieList";
import DetailMovie from "./components/DetailMovie";
import{useMovies} from "./components/CinemaContext"
import CinemaProvider from "./components/CinemaContext";

// pour que App reste propre et lisible,difficile a lire
function AppContent (){
  // recupere les donnees du context 
  const { isOpenDetail, detailTitle, KEY } = useMovies();
  return(
    <div>
      <Header/>
          <Main>
        <OurMovieList
        />
        {isOpenDetail ? (
          <DetailMovie KEY={KEY}
          detailTitle={detailTitle} 
        />
        ) : (
          <MovieList
          />
        )}
      </Main>
    </div>
  );
}

function App() {

  return (
    <CinemaProvider>
      <AppContent/>
    </CinemaProvider>
  );
}


export default App;
