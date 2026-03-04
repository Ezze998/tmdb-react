import type { Movie } from "../types/movie"

interface MovieCardProps{
    movie: Movie
}

export function MovieCard({movie}: MovieCardProps) {
    const imageBaseUrl = "https://image.tmdb.org/t/p/w500"
    return (
        <div className="card bg-base-100 w-full shadow-sm">
            <figure>
              <img
                src={imageBaseUrl+movie.poster_path}
                alt={movie.title} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{movie.title}</h2>
              <p>{movie.release_date}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary w-full">See Details</button>
              </div>
            </div>
          </div>
    )
}