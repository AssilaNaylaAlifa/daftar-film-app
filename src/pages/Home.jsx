import { Link } from "react-router-dom";

function Home() {
  const popularMovies = [
    {
      title: "Interstellar",
      genre: "Sci-Fi",
      rating: "⭐ 9.5",
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      title: "Avengers: Endgame",
      genre: "Action",
      rating: "⭐ 9.0",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    },
    {
      title: "The Batman",
      genre: "Action",
      rating: "⭐ 8.7",
      image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    },
  ];

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <h1>🎬 Movie List App</h1>
        <p style={{ color: "#475569", fontSize: "1.1rem", marginBottom: "25px" }}>
          Jelajahi dunia sinema tanpa batas. Temukan informasi, rating, dan detail 
          dari film-film terbaik di seluruh dunia dalam satu platform modern.
        </p>
        <Link to="/movies" className="btn">
          Lihat Daftar Film
        </Link>
      </section>

      {/* Film Populer */}
      <section>
        <h2 className="section-title">🔥 Film Populer Minggu Ini</h2>

        <div className="card-grid">
          {popularMovies.map((movie, index) => (
            <div className="card" key={index}>
              <img src={movie.image} alt={movie.title} />
              <div className="card-body">
                <h3>{movie.title}</h3>
                <p className="genre">{movie.genre}</p>
                <p className="rating">{movie.rating}</p>
                <Link to="/movies" className="detail-btn">
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section">
        <div className="info-card">
          <h2>20+</h2>
          <p>Koleksi Film Pilihan</p>
        </div>

        <div className="info-card">
          <h2>8.5+</h2>
          <p>Rating Rata-rata Tinggi</p>
        </div>

        <div className="info-card">
          <h2>24/7</h2>
          <p>Update Informasi Sinema</p>
        </div>
      </section>
    </div>
  );
}

export default Home;