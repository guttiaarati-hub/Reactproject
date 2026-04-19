import { useEffect, useState } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Navbar from "./components/Navbar";
import AddRecipe from "./components/AddRecipe";
import RecipeList from "./components/RecipeList";
import Auth from "./components/Auth";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div style={styles.pageBg}>
      <Navbar />

      {user ? (
        <>
          {/* 🌟 USER PANEL */}
          <div style={styles.userCard}>
            <p style={styles.welcome}>Welcome 👋 {user.email}</p>
            <button style={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </div>

          <AddRecipe />
          <RecipeList />
        </>
      ) : (
        <Auth />
      )}
    </div>
  );
}

const styles = {
  // 🌈 SAME BACKGROUND EVERYWHERE
  pageBg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fff9c4, #ffe082, #ffcc80, #ffb74d)",
    paddingBottom: "30px"
  },

  // 🧊 GLASS USER CARD
  userCard: {
    margin: "20px auto",
    width: "400px",
    padding: "15px",
    borderRadius: "15px",
    textAlign: "center",

    background: "rgba(255,255,255,0.3)",
    backdropFilter: "blur(10px)",

    boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
  },

  welcome: {
    marginBottom: "10px",
    fontWeight: "bold",
    color: "#5d4037"
  },

  logoutBtn: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #ff7043, #d84315)",
    color: "white",
    cursor: "pointer"
  }
};

export default App;