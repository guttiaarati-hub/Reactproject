import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Signup Successful ✅");
  };

  const handleLogin = async () => {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login Successful 🔐");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🍴 Login / Signup</h2>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={handleSignup}>
            ✨ Signup
          </button>

          <button style={styles.button} onClick={handleLogin}>
            🔐 Login
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    background:
      "linear-gradient(135deg, #FFF9C4, #FFD54F, #FFC107, #FF9800, #F57C00)",
    backgroundSize: "300% 300%",
  },

  card: {
    width: "360px",
    padding: "32px",
    borderRadius: "28px",
    background: "rgba(255, 255, 255, 0.18)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow:
      "0 8px 32px rgba(255, 140, 0, 0.25), inset 0 0 10px rgba(255,255,255,0.2)",
    display: "grid",
    gap: "18px",
  },

  heading: {
    textAlign: "center",
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    color: "#5D2E00",
    letterSpacing: "0.5px",
    textShadow: "1px 1px 2px rgba(255,255,255,0.5)",
  },

  input: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(255,255,255,0.22)",
    backdropFilter: "blur(10px)",
    outline: "none",
    fontSize: "15px",
    color: "#4A2C00",
    boxShadow: "inset 0 2px 6px rgba(255,255,255,0.2)",
  },

  buttonGroup: {
    display: "flex",
    gap: "12px",
  },

  button: {
    flex: 1,
    padding: "14px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(255, 140, 0, 0.35)",
    transition: "0.3s ease",
  }
};

export default Auth;