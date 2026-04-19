import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

function AddRecipe() {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "recipes"), {
      title,
      ingredients,
      steps,
      user: auth.currentUser?.email,
      createdAt: new Date()
    });

    setTitle("");
    setIngredients("");
    setSteps("");
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.heading}>🍽 Add Recipe</h2>

        <input
          style={styles.input}
          placeholder="Recipe Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Preparation Steps"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
        />

        <button style={styles.button}>✨ Add Recipe</button>
      </form>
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
    width: "430px",
    padding: "32px",
    borderRadius: "28px",
    background: "rgba(255, 255, 255, 0.18)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow:
      "0 8px 32px rgba(255, 140, 0, 0.25), inset 0 0 10px rgba(255,255,255,0.2)",
    display: "grid",
    gap: "16px",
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

  textarea: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(255,255,255,0.22)",
    backdropFilter: "blur(10px)",
    outline: "none",
    fontSize: "15px",
    color: "#4A2C00",
    minHeight: "100px",
    resize: "none",
    boxShadow: "inset 0 2px 6px rgba(255,255,255,0.2)",
  },

  button: {
    padding: "14px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(255, 140, 0, 0.35)",
    transition: "0.3s ease",
  }
};

export default AddRecipe;