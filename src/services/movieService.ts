import type { MovieResponse } from "../types/movie";

const apikey = import.meta.env.VITE_API_KEY // Ambil API_KEY dari .env

export async function getPopularMovies(): Promise<MovieResponse> {
    const response = await fetch("https://api.themoviedb.org/3/movie/popular", {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${apikey}`
        }
    })

    // Kita return data dari responsenya
    return response.json()

}

// Cari movie by judul
export async function searchMovie(title: string): Promise<MovieResponse> {
    const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${title}`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${apikey}`
        }
    })

    // Kita return data dari responsenya
    return response.json()

}