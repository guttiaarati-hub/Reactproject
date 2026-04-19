import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      window.location.href = "/";
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logoContainer}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1995/1995572.png"
            alt="Logo"
            style={styles.logo}
          />
          <span style={styles.logoText}>🍽️ Recipe App</span>
        </div>

        {/* Desktop Menu */}
        <div style={styles.desktopMenu}>
          <a href="/" style={styles.navLink}>🏠 Home</a>

          {user ? (
            <div style={styles.userSection}>
              <span style={styles.userEmail}>👤 {user.email}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                🚪 Logout
              </button>
            </div>
          ) : (
            <div style={styles.authButtons}>
              <a href="/login" style={styles.loginBtn}>Login</a>
              <a href="/signup" style={styles.signupBtn}>Sign Up</a>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          style={styles.menuBtn}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={styles.mobileMenu}>
          <a
            href="/"
            style={styles.mobileNavLink}
            onClick={() => setIsMenuOpen(false)}
          >
            🏠 Home
          </a>

          {user ? (
            <>
              <div style={styles.mobileUserEmail}>👤 {user.email}</div>
              <button onClick={handleLogout} style={styles.mobileLogoutBtn}>
                🚪 Logout
              </button>
            </>
          ) : (
            <div style={styles.mobileAuthButtons}>
              <a
                href="/login"
                style={styles.mobileLoginBtn}
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </a>

              <a
                href="/signup"
                style={styles.mobileSignupBtn}
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </a>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

const styles = {
  navbar: {
    background:
      "linear-gradient(135deg, rgba(255,249,196,0.8), rgba(255,213,79,0.75), rgba(255,193,7,0.7), rgba(255,152,0,0.7), rgba(245,124,0,0.75))",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(255,255,255,0.3)",
    boxShadow:
      "0 8px 30px rgba(255, 140, 0, 0.15), inset 0 0 8px rgba(255,255,255,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  logo: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    boxShadow: "0 4px 10px rgba(255,140,0,0.2)",
  },

  logoText: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#5D2E00",
    letterSpacing: "0.5px",
    textShadow: "1px 1px 2px rgba(255,255,255,0.5)",
  },

  desktopMenu: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  navLink: {
    color: "#5D2E00",
    textDecoration: "none",
    fontSize: "1rem",
    padding: "10px 14px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.25)",
    backdropFilter: "blur(10px)",
    fontWeight: "500",
  },

  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginLeft: "20px",
  },

  userEmail: {
    fontSize: "0.9rem",
    background: "rgba(255,255,255,0.2)",
    color: "#5D2E00",
    padding: "8px 14px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.25)",
    backdropFilter: "blur(10px)",
  },

  logoutBtn: {
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "14px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "600",
  },

  authButtons: {
    display: "flex",
    gap: "10px",
  },

  loginBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "#5D2E00",
    textDecoration: "none",
    padding: "10px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.35)",
    backdropFilter: "blur(10px)",
  },

  signupBtn: {
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    textDecoration: "none",
    padding: "10px 16px",
    borderRadius: "14px",
    fontWeight: "600",
  },

  menuBtn: {
    display: "none",
    background: "none",
    border: "none",
    color: "#5D2E00",
    fontSize: "1.8rem",
    cursor: "pointer",
  },

  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    background:
      "linear-gradient(135deg, rgba(255,249,196,0.85), rgba(255,213,79,0.8), rgba(255,152,0,0.75))",
    backdropFilter: "blur(18px)",
    padding: "1rem",
    gap: "12px",
  },

  mobileNavLink: {
    color: "#5D2E00",
    textDecoration: "none",
    padding: "14px",
    textAlign: "center",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.2)",
  },

  mobileUserEmail: {
    textAlign: "center",
    padding: "14px",
    background: "rgba(255,255,255,0.2)",
    color: "#5D2E00",
    borderRadius: "14px",
  },

  mobileLogoutBtn: {
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    cursor: "pointer",
  },

  mobileAuthButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  mobileLoginBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "#5D2E00",
    textDecoration: "none",
    padding: "14px",
    textAlign: "center",
    borderRadius: "14px",
  },

  mobileSignupBtn: {
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    textDecoration: "none",
    padding: "14px",
    textAlign: "center",
    borderRadius: "14px",
  },
};

export default Navbar;