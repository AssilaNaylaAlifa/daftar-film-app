function Contact() {
  return (
    <div className="container" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      
      {/* 1. KARTU HEADER UTAMA */}
      <div 
        style={{
          backgroundColor: "#ffffff",
          padding: "35px 40px",
          borderRadius: "24px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e2e8f0",
          marginBottom: "30px"
        }}
      >
        <h1 style={{ color: "#4f46e5", fontSize: "2.2rem", fontWeight: "800", margin: "0 0 10px 0" }}>
          📞 Hubungi Kami
        </h1>
        <p style={{ color: "#64748b", fontSize: "1.05rem", margin: 0 }}>
          Jika memiliki pertanyaan, saran, atau ingin memberikan masukan mengenai website ini, silakan hubungi tim kami melalui formulir atau kontak di bawah ini.
        </p>
      </div>

      {/* Grid Layout untuk Konten Bawah */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "30px" }}>
        
        {/* KOLOM KIRI: KARTU INFORMASI KONTAK */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Card Email */}
          <div style={{ backgroundColor: "#ffffff", padding: "25px", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.04)" }}>
            <h3 style={{ color: "#4f46e5", margin: "0 0 8px 0", fontSize: "1.1rem", fontWeight: "700" }}>📧 Email Resmi</h3>
            <p style={{ margin: 0, color: "#334155", fontWeight: "500" }}>admin@movielist.com</p>
          </div>

          {/* Card WhatsApp */}
          <div style={{ backgroundColor: "#ffffff", padding: "25px", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.04)" }}>
            <h3 style={{ color: "#10b981", margin: "0 0 8px 0", fontSize: "1.1rem", fontWeight: "700" }}>📱 WhatsApp</h3>
            <p style={{ margin: 0, color: "#334155", fontWeight: "500" }}>0812-3456-7890</p>
          </div>

          {/* Card Alamat */}
          <div style={{ backgroundColor: "#ffffff", padding: "25px", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.04)" }}>
            <h3 style={{ color: "#ef4444", margin: "0 0 8px 0", fontSize: "1.1rem", fontWeight: "700" }}>📍 Alamat Kantor</h3>
            <p style={{ margin: 0, color: "#334155", fontWeight: "500" }}>Surabaya, Jawa Timur, Indonesia</p>
          </div>

        </div>

        {/* KOLOM KANAN: KARTU FORMULIR INTERAKTIF */}
        <div 
          style={{ 
            backgroundColor: "#ffffff", 
            padding: "35px", 
            borderRadius: "24px", 
            border: "1px solid #e2e8f0", 
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" 
          }}
        >
          <h3 style={{ color: "#1e1b4b", margin: "0 0 20px 0", fontSize: "1.25rem", fontWeight: "700" }}>
            💬 Kirim Pesan Langsung
          </h3>
          
          <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontWeight: "500", fontSize: "0.9rem" }}>Nama Lengkap</label>
              <input type="text" placeholder="Masukkan nama Anda" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box", backgroundColor: "#f8fafc" }} />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontWeight: "500", fontSize: "0.9rem" }}>Alamat Email</label>
              <input type="email" placeholder="nama@email.com" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box", backgroundColor: "#f8fafc" }} />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontWeight: "500", fontSize: "0.9rem" }}>Isi Pesan</label>
              <textarea rows="4" placeholder="Tulis pertanyaan atau saran Anda di sini..." style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box", resize: "none", backgroundColor: "#f8fafc" }}></textarea>
            </div>

            <button type="submit" className="btn" style={{ width: "100%", border: "none", cursor: "pointer", padding: "14px", marginTop: "5px" }}>
              Kirim Pesan Sekarang
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}

export default Contact;