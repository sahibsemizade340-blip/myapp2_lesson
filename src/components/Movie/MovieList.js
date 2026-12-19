
import Movie from "./Movie";

export default function MovieList({ movies }) {

    if (movies.length === 0) {
        return <h2>No movies found!</h2>;
    }

    return (
        <div>
            <h2>Movies</h2>

            <div className="movie-list">
                {
                    movies.map((movie) => (
                        <Movie
                            key={movie.id}
                            movie={movie}
                        />
                    ))
                }
            </div>

        </div>
    );
}
