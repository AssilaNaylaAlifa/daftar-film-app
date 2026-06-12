import { useParams, Link } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();

  const movies = [
    {
      id: 1,
      title: "Interstellar",
      genre: "Sci-Fi",
      rating: "⭐ 9.5",
      year: "2014",
      duration: "169 Menit",
      description:
        "Interstellar menceritakan perjalanan sekelompok astronot yang mencari planet baru untuk menyelamatkan umat manusia.",
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 2,
      title: "Avengers: Endgame",
      genre: "Action",
      rating: "⭐ 9.0",
      year: "2019",
      duration: "181 Menit",
      description:
        "Para Avengers berusaha mengembalikan keadaan dunia setelah peristiwa Infinity War.",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    },
    {
      id: 3,
      title: "Spider-Man: No Way Home",
      genre: "Action",
      rating: "⭐ 8.8",
      year: "2021",
      duration: "148 Menit",
      description:
        "Peter Parker menghadapi musuh dari berbagai semesta setelah identitasnya terbongkar.",
      image: "https://image.tmdb.org/t/p/w500/5weKU0WQ5CWoLx2M3HcM8wEal9M.jpg",
    },
    {
      id: 4,
      title: "The Batman",
      genre: "Action",
      rating: "⭐ 8.7",
      year: "2022",
      duration: "176 Menit",
      description:
        "Batman menyelidiki kasus pembunuhan berantai yang mengancam Kota Gotham.",
      image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    },
    {
      id: 5,
      title: "Avatar",
      genre: "Adventure",
      rating: "⭐ 8.9",
      year: "2009",
      duration: "162 Menit",
      description:
        "Seorang mantan marinir dikirim ke planet Pandora dan terlibat dalam konflik besar.",
      image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    },
    {
      id: 6,
      title: "Inception",
      genre: "Sci-Fi",
      rating: "⭐ 9.1",
      year: "2010",
      duration: "148 Menit",
      description:
        "Seorang pencuri profesional memasuki mimpi seseorang untuk mencuri maupun menanamkan ide.",
      image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    },
  ];

  const movie = movies.find((item) => item.id === Number(id));

  // Tampilan jika film tidak ditemukan (Dibuat berupa Card Peringatan)
  if (!movie) {
    return (
      <div className="container" style={{ paddingTop: "40px" }}>
        <div style={{ backgroundColor: "#ffffff", padding: "40px", borderRadius: "24px", textAlign: "center", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" }}>
          <h2 style={{ color: "#ef4444", margin: "0 0 15px 0" }}>⚠️ Film Tidak Ditemukan</h2>
          <p style={{ color: "#64748b", marginBottom: "20px" }}>Maaf, data detail mengenai film yang Anda cari tidak tersedia.</p>
          <Link to="/movies" className="btn" style={{ textDecoration: "none" }}>Kembali ke Daftar Film</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      
      {/* KARTU UTAMA DETAIL FILM */}
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "24px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          {/* Sisi Kiri: Poster Film (Card Image) */}
          <div style={{ flexShrink: 0, margin: "0 auto" }}>
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "280px",
                borderRadius: "20px",
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.15)",
                display: "block",
              }}
            />
          </div>

          {/* Sisi Kanan: Metadata & Informasi Film */}
          <div style={{ flex: "1 1 400px" }}>
            
            {/* Judul Film */}
            <h1 style={{ color: "#1e1b4b", fontSize: "2.4rem", fontWeight: "800", margin: "0 0 15px 0", lineHeight: "1.2" }}>
              {movie.title}
            </h1>

            {/* Deretan Badge Metadata */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "25px" }}>
              <span style={{ backgroundColor: "#e0e7ff", color: "#4f46e5", padding: "6px 14px", borderRadius: "30px", fontSize: "0.85rem", fontWeight: "600" }}>
                🎬 {movie.genre}
              </span>
              <span style={{ backgroundColor: "#fef3c7", color: "#d97706", padding: "6px 14px", borderRadius: "30px", fontSize: "0.85rem", fontWeight: "600" }}>
                {movie.rating}
              </span>
              <span style={{ backgroundColor: "#f1f5f9", color: "#475569", padding: "6px 14px", borderRadius: "30px", fontSize: "0.85rem", fontWeight: "600" }}>
                📅 {movie.year}
              </span>
              <span style={{ backgroundColor: "#f1f5f9", color: "#475569", padding: "6px 14px", borderRadius: "30px", fontSize: "0.85rem", fontWeight: "600" }}>
                ⏳ {movie.duration}
              </span>
            </div>

            {/* Blok Sub-Card Sinopsis */}
            <div 
              style={{ 
                backgroundColor: "#f8fafc", 
                padding: "25px", 
                borderRadius: "16px", 
                border: "1px solid #e2e8f0",
                marginBottom: "30px"
              }}
            >
              <h3 style={{ color: "#1e293b", margin: "0 0 10px 0", fontSize: "1.1rem", fontWeight: "700" }}>
                📄 Sinopsis Film
              </h3>
              <p style={{ color: "#475569", lineHeight: "28px", margin: 0, fontSize: "1rem" }}>
                {movie.description}
              </p>
            </div>

            {/* Tombol Aksi Navigasi */}
            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
              <Link
                to="/movies"
                className="detail-btn"
                style={{
                  padding: "14px 28px",
                  borderRadius: "12px",
                  display: "inline-block",
                  textAlign: "center",
                  fontSize: "0.95rem",
                  fontWeight: "600"
                }}
              >
                ← Kembali ke Daftar Film
              </Link>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default MovieDetail;