
import Cinema from "./components/Cinema/Cinema";

const cinema = {
    name: "Cinema Plus",
    address: "Baku, Azerbaijan",
    rating: 9.8,

    movies: [
        {
            id: 1,
            name: "Interstellar",
            genre: "Sci-Fi",
            rejissor: "Christopher Nolan",
            imdb: 8.7,
            finance: 165000000,
            description: "A team of explorers travel beyond this galaxy to discover a new world.",
            img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
        },
        {
            id: 2,
            name: "Inception",
            genre: "Action",
            rejissor: "Christopher Nolan",
            imdb: 8.8,
            finance: 160000000,
            description: "A thief who steals corporate secrets through dream-sharing technology.",
            img: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
        },
        {
            id: 3,
            name: "The Dark Knight",
            genre: "Action",
            rejissor: "Christopher Nolan",
            imdb: 9.0,
            finance: 185000000,
            description: "Batman faces a dangerous criminal in Gotham City.",
            img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
        }
    ],

    reviews: [
        {
            id: 1,
            username: "Ali",
            comment: "Very good cinema!"
        },
        {
            id: 2,
            username: "Murad",
            comment: "Amazing movies and great atmosphere."
        },
        {
            id: 3,
            username: "Aysel",
            comment: "I really enjoyed my experience."
        }
    ]
};

export default function App() {
    return (
        <div>
            <Cinema cinema={cinema} />
        </div>
    );
}
