import "./Cinema.css";

export default function CinemaInfo({ cinema }) {

    return (
        <nav className="navbar">

            <h1>{cinema.name}</h1>

            <div className="navbar-info">
                <span>{cinema.address}</span>
                <span>⭐ {cinema.rating}</span>
            </div>

        </nav>
    );
}