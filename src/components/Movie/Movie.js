
import MovieDetails from "./MovieDetails";
import "./Movie.css";

export default function Movie({ movie }) {

    return (
        <div className="movie-card">

            <img
                src={movie.img}
                alt={movie.name}
            />

            <div className="movie-content">

                <h2>{movie.name}</h2>

                <MovieDetails movie={movie} />

            </div>

        </div>
    );
}
