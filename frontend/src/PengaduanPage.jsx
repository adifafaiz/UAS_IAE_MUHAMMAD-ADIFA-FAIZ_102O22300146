import React, { useState } from "react";
import { gql, useQuery, useMutation } from "@apollo/client";

const GET_PENGADUAN = gql`
  query {
    daftarPengaduan {
      id
      judul
      isi
    }
  }
`;

const TAMBAH_PENGADUAN = gql`
  mutation TambahPengaduan($judul: String!, $isi: String!) {
    tambahPengaduan(judul: $judul, isi: $isi) {
      id
      judul
      isi
    }
  }
`;

export default function PengaduanPage() {
  const { data, loading, error, refetch } = useQuery(GET_PENGADUAN);
  const [tambahPengaduan] = useMutation(TAMBAH_PENGADUAN);

  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [preview, setPreview] = useState(null);

  // STATUS SIMULASI FRONTEND
  const [statusMap, setStatusMap] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    await tambahPengaduan({ variables: { judul, isi } });
    setJudul("");
    setIsi("");
    setPreview(null);
    refetch();
  };

  const updateStatus = (id, status) => {
    setStatusMap({ ...statusMap, [id]: status });
  };

  if (loading) return <p style={{ color: "#fff" }}>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error.message}</p>;

  return (
    <div style={{ padding: 30 }}>
      {/* FORM */}
      <div style={cardStyle}>
        <h2>➕ Buat Pengaduan</h2>

        <input
          placeholder="Judul Pengaduan"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Isi Pengaduan"
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
          rows={4}
          style={inputStyle}
        />

        <label>📎 Upload Bukti</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPreview(URL.createObjectURL(e.target.files[0]))}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: "100%", marginTop: 10, borderRadius: 10 }}
          />
        )}

        <button style={buttonStyle} onClick={handleSubmit}>
          Kirim Pengaduan
        </button>
      </div>

      {/* LIST */}
      <h3 style={{ color: "#fff", marginTop: 40 }}>📄 Daftar Pengaduan</h3>

      <div style={gridStyle}>
        {data.daftarPengaduan.map((p) => {
          const status = statusMap[p.id] || "Pending";

          return (
            <div key={p.id} style={listCardStyle}>
              <h4>{p.judul}</h4>
              <p>{p.isi}</p>

              <span style={badgeStyle(status)}>{status}</span>

              <div style={{ marginTop: 10 }}>
                <button onClick={() => updateStatus(p.id, "Proses")} style={miniBtn}>
                  Proses
                </button>
                <button onClick={() => updateStatus(p.id, "Selesai")} style={miniBtn}>
                  Selesai
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const cardStyle = {
  background: "#fff",
  padding: 25,
  borderRadius: 15,
  maxWidth: 600,
  margin: "0 auto",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};

const inputStyle = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: 12,
  borderRadius: 8,
  border: "none",
  background: "linear-gradient(135deg,#1e3c72,#2a5298)",
  color: "#fff",
  cursor: "pointer",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: 15,
};

const listCardStyle = {
  background: "#fff",
  padding: 15,
  borderRadius: 12,
  boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
};

const badgeStyle = (status) => ({
  display: "inline-block",
  padding: "4px 10px",
  borderRadius: 20,
  fontSize: 12,
  color: "#fff",
  background:
    status === "Selesai"
      ? "#2ecc71"
      : status === "Proses"
      ? "#f39c12"
      : "#e74c3c",
});

const miniBtn = {
  marginRight: 5,
  padding: "5px 10px",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};
