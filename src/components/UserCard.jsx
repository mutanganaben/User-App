import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FavoritesContext } from "../context/FavoritesContext.jsx";


function UserCard({ user }) {
  const { theme } = useContext(ThemeContext);
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((u) => u.id === user.id);

  return (
    <div
      style={{
        border: "1px solid",
        borderColor: theme === "light" ? "#ccc" : "#555",
        backgroundColor: theme === "light" ? "#fff" : "#2a2a2a",
        color: theme === "light" ? "#000" : "#fff",
        margin: "10px 0",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      <h4>{user.name}</h4>
      <p>{user.email}</p>
      <button onClick={() => toggleFavorite(user)}>
        {isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>
      <Link to={`/users/${user.id}`}>View Details</Link>
    </div>
  );
}

export default UserCard;