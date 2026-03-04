import { useEffect, useState } from "react";
import { MovieGrid } from "./components/MovieGrid";
import { Navbar } from "./components/Navbar";
import { Pagination } from "./components/Pagination";
import { SearchBar } from "./components/SearchBar";
import { getPopularMovies, searchMovie } from "./services/movieService";
import type { Movie } from "./types/movie";

/* =================================
   Debounce Hook
================================= */
function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/* =================================
   App
================================= */
export default function App() {

  // Logic untuk get movies
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);

  // debounce biar tidak spam API
  const debouncedSearch = useDebounce(searchText, 500);


  // Ambil data dari tmdb untuk endpoint popular movies
  // Buat logic untuk search movie dengan useEffect
  // Jika searchText kosong, maka ambil popular movie
  // Jika searchText ada isinya, maka ambil movie yang di search
  useEffect(() => {

    // Buat anonymous function bernama 'getMovies' dalam useEffect
    const getMovies = async () => {
      try {
        setLoading(true);

        if (debouncedSearch.trim().length === 0) {
          const data = await getPopularMovies();
          setMovies(data.results);
        } else {
          // Cari filmnya disini
          const data = await searchMovie(debouncedSearch);
          setMovies(data.results);
        }

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // Panggil getMovies ini untuk mendapatkan data movie dari server
    getMovies();

  }, [debouncedSearch]);


  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main className="px-20 py-10">

        {/* Search Bar */}
        <SearchBar searchText={searchText} setSearchText={setSearchText} />


        {/* =============================
           Loading UI (DaisyUI)
        ============================= */}

        {/* First load */}
        {loading && movies.length === 0 && (
          <div className="flex flex-col items-center justify-center my-20 gap-3">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="text-base-content/70">Loading movies...</p>
          </div>
        )}

        {/* Searching */}
        {loading && movies.length > 0 && (
          <div className="flex flex-col items-center justify-center my-10 gap-3">
            <span className="loading loading-dots loading-lg"></span>
            <p className="text-base-content/70">
              Searching for movies...
            </p>
          </div>
        )}


        {/* Movie Grid */}
        {!loading && <MovieGrid movies={movies} />}

        {/* Pagination */}
        <Pagination />

      </main>
    </>
  );
}
