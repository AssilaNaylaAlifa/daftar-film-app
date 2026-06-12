function About() {
  return (
    <div className="container" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      
      {/* 1. KARTU JUDUL & DESKRIPSI UTAMA */}
      <div 
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "24px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e2e8f0",
          marginBottom: "30px"
        }}
      >
        <h1
          style={{
            color: "#4f46e5",
            fontSize: "2.2rem",
            fontWeight: "800",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}
        >
          <span>🎬</span> Tentang Movie List App
        </h1>

        <p style={{ lineHeight: "32px", color: "#334155", fontSize: "1.05rem", marginBottom: "16px" }}>
          <strong>Movie List App</strong> adalah platform direktori film digital yang dirancang untuk memberikan kemudahan bagi para pecinta sinema dalam mencari dan menjelajahi informasi film terkini. Kami mengintegrasikan database film populer guna menyajikan referensi terbaik untuk rekomendasi tontonan Anda.
        </p>

        <p style={{ lineHeight: "32px", color: "#475569", fontSize: "1.05rem", margin: 0 }}>
          Melalui antarmuka yang bersih, responsif, dan sinematik, pengguna dapat dengan cepat melihat katalog film dari berbagai genre, memeriksa rating komunitas, serta mengakses ringkasan detail dari setiap karya layar lebar.
        </p>
      </div>

      {/* 2. KARTU FITUR UTAMA */}
      <div 
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "24px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e2e8f0",
          marginBottom: "30px"
        }}
      >
        <h2
          style={{
            color: "#1e1b4b",
            fontSize: "1.6rem",
            fontWeight: "700",
            marginBottom: "25px",
          }}
        >
          🚀 Fitur Utama Platform
        </h2>

        <ul
          style={{
            lineHeight: "36px",
            paddingLeft: "20px",
            color: "#334155",
            fontSize: "1rem",
            margin: 0
          }}
        >
          <li><strong style={{ color: "#4f46e5" }}>Eksplorasi Katalog:</strong> Penelusuran daftar film populer yang diperbarui secara berkala.</li>
          <li><strong style={{ color: "#4f46e5" }}>Sistem Rating Akurat:</strong> Menampilkan penilaian skor film yang objektif sebagai panduan menonton.</li>
          <li><strong style={{ color: "#4f46e5" }}>Navigasi Cepat (Instant Routing):</strong> Perpindahan halaman yang mulus dan instan untuk kenyamanan menjelajah.</li>
          <li><strong style={{ color: "#4f46e5" }}>Antarmuka Responsif:</strong> Kenyamanan visual maksimal baik diakses melalui perangkat seluler maupun desktop.</li>
        </ul>
      </div>

      {/* 3. KARTU VISI & MISI */}
      <div
        style={{
          background: "linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%)",
          padding: "35px",
          borderRadius: "24px",
          border: "1px solid #bae6fd",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.02)",
        }}
      >
        <h3 style={{ color: "#0369a1", margin: "0 0 12px 0", fontWeight: "700", fontSize: "1.25rem" }}>
          💡 Visi & Komitmen Kami
        </h3>
        <p style={{ color: "#0c4a6e", margin: 0, lineHeight: "28px", fontSize: "1rem" }}>
          Kami berkomitmen untuk terus meningkatkan pengalaman pengguna dengan menghadirkan pembaruan data film yang akurat serta performa website yang optimal demi menjadi ruang kurasi film andalan Anda.
        </p>
      </div>

    </div>
  );
}

export default About;