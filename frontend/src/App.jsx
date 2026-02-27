import React, { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [docId, setDocId] = useState("");
  const [name, setName] = useState("");
  const [download, setDownload] = useState("");

  const upload = async () => {
    const form = new FormData();
    form.append("file", file);

    const res = await fetch("http://localhost:8000/api/docs/upload", {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    setDocId(data.doc_id);
    alert("Uploaded successfully ✅");
  };

  const sign = async () => {
    const res = await fetch("http://localhost:8000/api/sign/finalize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doc_id: docId,
        signer_name: name,
      }),
    });

    const data = await res.json();
    setDownload("http://localhost:8000/files/" + data.signed_file);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>✨ Smart Document Signer</h1>
        <p style={styles.subtitle}>
          Upload, sign, and download documents instantly
        </p>

        {/* Upload Section */}
        <div style={styles.section}>
          <h3 style={styles.heading}>📤 Upload PDF</h3>
          <input
            type="file"
            style={styles.input}
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button style={styles.primaryBtn} onClick={upload}>
            Upload File
          </button>
        </div>

        {/* Sign Section */}
        <div style={styles.section}>
          <h3 style={styles.heading}>✍️ Sign Document</h3>
          <input
            placeholder="Enter your name"
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button style={styles.secondaryBtn} onClick={sign}>
            Sign Document
          </button>
        </div>

        {/* Download Section */}
        {download && (
          <div style={styles.downloadBox}>
            <h3>🎉 Signed Successfully!</h3>
            <a href={download} download style={styles.downloadBtn}>
              Download Signed PDF
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    width: "400px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "5px",
    color: "#333",
  },
  subtitle: {
    color: "#777",
    marginBottom: "25px",
  },
  section: {
    marginBottom: "20px",
  },
  heading: {
    marginBottom: "10px",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  primaryBtn: {
    background: "#667eea",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
  },
  secondaryBtn: {
    background: "#28c76f",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
  },
  downloadBox: {
    marginTop: "20px",
    padding: "15px",
    background: "#f1f5ff",
    borderRadius: "10px",
  },
  downloadBtn: {
    display: "inline-block",
    marginTop: "10px",
    textDecoration: "none",
    background: "#ff9f43",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
  },
};