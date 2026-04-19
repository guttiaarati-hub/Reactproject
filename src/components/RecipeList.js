import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import RecipeCard from "./RecipeCard";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "recipes"), (snapshot) => {
      setRecipes(
        snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id
        }))
      );
    });

    return () => unsubscribe();
  }, []);

  const filteredRecipes = recipes.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🍽 Discover Delicious Recipes</h1>

      <div style={styles.searchBox}>
        <input
          style={styles.input}
          placeholder="🔍 Search recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={styles.grid}>
        {filteredRecipes.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px 30px",
    background:
      "linear-gradient(135deg, #FFF9C4, #FFD54F, #FFC107, #FF9800, #F57C00)",
    backgroundSize: "300% 300%",
  },

  heading: {
    textAlign: "center",
    fontSize: "34px",
    fontWeight: "700",
    color: "#5D2E00",
    marginBottom: "30px",
    textShadow: "1px 1px 2px rgba(255,255,255,0.4)",
  },

  searchBox: {
    maxWidth: "700px",
    margin: "0 auto 40px auto",
    padding: "18px",
    borderRadius: "24px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow:
      "0 8px 32px rgba(255, 140, 0, 0.18), inset 0 0 10px rgba(255,255,255,0.2)",
  },

  input: {
    width: "100%",
    padding: "16px 18px",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.35)",
    background: "rgba(255,255,255,0.22)",
    backdropFilter: "blur(10px)",
    outline: "none",
    fontSize: "16px",
    color: "#4A2C00",
    boxShadow: "inset 0 2px 6px rgba(255,255,255,0.2)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "28px",
    alignItems: "start",
  }
};

export default RecipeList;