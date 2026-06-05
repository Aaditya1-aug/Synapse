import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Camera from "./Camera"; // adjust path if needed

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("teacher");
  const [passkey, setPasskey] = useState("");
  const [image, setImage] = useState(null);
  const [photoMode, setPhotoMode] = useState("upload");

  const handleSignup = async () => {
    if (!name || !email || !password || !image) {
      alert("Please fill all fields and upload image");
      return;
    }

    if (role === "admin" && passkey !== "1020") {
      alert("Invalid admin passkey");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        { name, email, password, role, image },
        { headers: { "Content-Type": "application/json" } }
      );

      alert(res.data.msg);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Account</h2>

        <input
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          style={styles.input}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>

        {role === "admin" && (
          <input
            style={{ ...styles.input, ...styles.adminInput }}
            placeholder="Admin Passkey"
            value={passkey}
            onChange={(e) => setPasskey(e.target.value)}
          />
        )}

        {/* Photo Mode Toggle */}
        <div style={styles.toggleRow}>
          <button
            style={photoMode === "upload" ? styles.activeToggle : styles.toggle}
            onClick={() => setPhotoMode("upload")}
          >
            Upload Photo
          </button>
          <button
            style={photoMode === "camera" ? styles.activeToggle : styles.toggle}
            onClick={() => setPhotoMode("camera")}
          >
            Live Capture
          </button>
        </div>

        {/* Upload */}
        {photoMode === "upload" && (
          <input
            style={styles.file}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onloadend = () => setImage(reader.result);
              reader.readAsDataURL(file);
            }}
          />
        )}

        {/* Camera */}
        {photoMode === "camera" && (
          <Camera onCapture={(img) => setImage(img)} />
        )}

        {/* Preview */}
        {image && (
          <img
            src={image}
            alt="Preview"
            style={styles.preview}
          />
        )}

        <button style={styles.button} onClick={handleSignup}>
          Create Account
        </button>

        <p style={styles.link} onClick={() => navigate("/")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "20px"
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    padding: "28px",
    background: "rgba(255,255,255,0.96)",
    borderRadius: "18px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  heading: {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827"
  },

  input: {
    padding: "12px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    color: "#111827",
    background: "#f9fafb"
  },

  adminInput: {
    border: "1px solid #f59e0b",
    background: "#fffbeb"
  },

  file: {
    fontSize: "13px",
    padding: "6px"
  },

  toggleRow: {
    display: "flex",
    gap: "10px"
  },

  toggle: {
    flex: 1,
    padding: "8px",
    borderRadius: "10px",
    border: "1px solid #c7d2fe",
    background: "#eef2ff",
    cursor: "pointer",
    fontWeight: "600"
  },

  activeToggle: {
    flex: 1,
    padding: "8px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #4338ca)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700"
  },

  preview: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    objectFit: "cover",
    alignSelf: "center",
    border: "3px solid #6366f1"
  },

  button: {
    padding: "12px",
    background: "linear-gradient(135deg, #2563eb, #1e40af)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
    boxShadow: "0 10px 20px rgba(37,99,235,0.4)"
  },

  link: {
    textAlign: "center",
    color: "#2563eb",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500"
  }
};
