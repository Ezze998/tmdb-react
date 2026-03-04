import type { Movie } from "../types/movie";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
    movies: Movie[],
}

export function MovieGrid({ movies }: MovieGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 m-8 gap-10" >
            {movies.map(m => (
                <MovieCard movie={m} key={m.id}/>
            ))}

        </div>
    )
}