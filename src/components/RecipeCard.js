import { useState } from "react";
import { db } from "../firebase";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";

function RecipeCard({ recipe }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(recipe.title);
  const [ingredients, setIngredients] = useState(recipe.ingredients);
  const [steps, setSteps] = useState(recipe.steps);

  const handleDelete = async () => {
    await deleteDoc(doc(db, "recipes", recipe.id));
  };

  const handleUpdate = async () => {
    await updateDoc(doc(db, "recipes", recipe.id), {
      title,
      ingredients,
      steps
    });
    setIsEditing(false);
  };

  return (
    <div style={styles.card}>
      {isEditing ? (
        <>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            style={styles.textarea}
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />

          <textarea
            style={styles.textarea}
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />

          <button style={styles.saveBtn} onClick={handleUpdate}>
            ✨ Save
          </button>
        </>
      ) : (
        <>
          <h3 style={styles.title}>🍽 {recipe.title}</h3>

          <div style={styles.sectionBox}>
            <p style={styles.label}>🧂 Ingredients</p>
            <p style={styles.text}>{recipe.ingredients}</p>
          </div>

          <div style={styles.sectionBox}>
            <p style={styles.label}>👨‍🍳 Steps</p>
            <p style={styles.text}>{recipe.steps}</p>
          </div>

          <div style={styles.buttonGroup}>
            <button
              style={styles.editBtn}
              onClick={() => setIsEditing(true)}
            >
              ✏ Edit
            </button>

            <button
              style={styles.deleteBtn}
              onClick={handleDelete}
            >
              🗑 Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  card: {
    width: "100%",
    maxWidth: "450px",
    padding: "28px",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow:
      "0 8px 32px rgba(255, 140, 0, 0.20), inset 0 0 10px rgba(255,255,255,0.2)",
    display: "grid",
    gap: "16px",
    margin: "20px auto",
  },

  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#5D2E00",
    textAlign: "center",
    textShadow: "1px 1px 2px rgba(255,255,255,0.5)",
  },

  sectionBox: {
    background: "rgba(255,255,255,0.18)",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "18px",
    padding: "16px",
    backdropFilter: "blur(10px)",
  },

  label: {
    margin: 0,
    fontWeight: "700",
    fontSize: "15px",
    color: "#7A3E00",
    marginBottom: "8px",
  },

  text: {
    margin: 0,
    fontSize: "14px",
    color: "#4A2C00",
    lineHeight: "1.6",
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
  },

  buttonGroup: {
    display: "flex",
    gap: "12px",
  },

  editBtn: {
    flex: 1,
    padding: "14px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FFB300)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(255, 180, 0, 0.25)",
  },

  deleteBtn: {
    flex: 1,
    padding: "14px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(to right, #FF9800, #F57C00, #E65100)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(245, 124, 0, 0.25)",
  },

  saveBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(to right, #FFD54F, #FFC107, #FF9800, #F57C00)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(255, 140, 0, 0.30)",
  }
};

export default RecipeCard;