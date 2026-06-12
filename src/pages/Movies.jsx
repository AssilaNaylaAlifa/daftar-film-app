import { Link } from "react-router-dom";

function Movies() {
  const movies = [
    {
      id: 1,
      title: "Interstellar",
      genre: "Sci-Fi",
      rating: "⭐ 9.5",
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 2,
      title: "Avengers: Endgame",
      genre: "Action",
      rating: "⭐ 9.0",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    },
    {
      id: 4,
      title: "The Batman",
      genre: "Action",
      rating: "⭐ 8.7",
      image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    },
    {
      id: 5,
      title: "Avatar",
      genre: "Adventure",
      rating: "⭐ 8.9",
      image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    },
    {
      id: 6,
      title: "Inception",
      genre: "Sci-Fi",
      rating: "⭐ 9.1",
      image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    },
  ];

  return (
    <div className="container" style={styles.container}>
      
      {/* HEADER UTAMA */}
      <div style={styles.headerCard}>
        <h1 style={styles.headerTitle}>🎬 Daftar Film Populer</h1>
        <p style={styles.headerSubtitle}>
          Berikut beberapa koleksi film terbaik pilihan komunitas yang dapat Anda jelajahi detail sinopsisnya.
        </p>
      </div>

      {/* GRID DAFTAR FILM */}
      <div className="card-grid">
        {movies.map((movie) => (
          <div className="card" key={movie.id}>
            <img
              src={movie.image}
              alt={movie.title}
              style={styles.cardImage}
            />

            <div className="card-body" style={styles.cardBody}>
              <h3 style={styles.cardTitle}>{movie.title}</h3>

              {/* BADGES (GENRE & RATING) */}
              <div style={styles.badgeContainer}>
                <span style={styles.genreBadge}>🎭 {movie.genre}</span>
                <span style={styles.ratingBadge}>{movie.rating}</span>
              </div>

              {/* TOMBOL DETAIL */}
              <Link to={`/movies/${movie.id}`} className="detail-btn" style={styles.detailButton}>
                Detail Film
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// Pengelompokan Objek Styles agar JSX Tetap Bersih
const styles = {
  container: {
    paddingTop: "40px",
    paddingBottom: "40px",
  },
  headerCard: {
    backgroundColor: "#ffffff",
    padding: "35px 40px",
    borderRadius: "24px",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
    border: "1px solid #e2e8f0",
    marginBottom: "40px",
  },
  headerTitle: {
    color: "#4f46e5",
    fontSize: "2.2rem",
    fontWeight: "800",
    margin: "0 0 10px 0",
  },
  headerSubtitle: {
    color: "#64748b",
    fontSize: "1.05rem",
    margin: 0,
  },
  cardImage: {
    width: "100%",
    height: "380px",
    objectFit: "cover",
  },
  cardBody: {
    padding: "24px",
  },
  cardTitle: {
    fontSize: "1.25rem",
    color: "#1e293b",
    margin: "0 0 12px 0",
    fontWeight: "700",
  },
  badgeContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "10px",
  },
  genreBadge: {
    backgroundColor: "#e0e7ff",
    color: "#4f46e5",
    padding: "4px 12px",
    borderRadius: "30px",
    fontSize: "0.8rem",
    fontWeight: "600",
  },
  ratingBadge: {
    backgroundColor: "#fef3c7",
    color: "#d97706",
    padding: "4px 12px",
    borderRadius: "30px",
    fontSize: "0.8rem",
    fontWeight: "600",
  },
  detailButton: {
    display: "block",
    textAlign: "center",
    padding: "12px",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Movies;