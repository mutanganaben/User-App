import { useState } from "react";
import useFetch from "../hooks/useFetch";
import UserCard from "../components/UserCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";


function Users() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const [search, setSearch] = useState("");
  const { theme } = useContext(ThemeContext);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error.message} />;

  const filtered = data.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h4>Users List</h4>
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
    padding: "8px",
    marginBottom: "10px",
    width: "100%",
    borderRadius: "5px",
    border: "1px solid",
    borderColor: theme === "light" ? "#ccc" : "#555",
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
  }}
      />
      <p>{filtered.length} users found</p>

      {filtered.length > 0 ? (
        filtered.map((user) => (
          <UserCard key={user.id} user={user} />
        ))
      ) : (
        <div style={{ marginTop: "20px" }}>
          <h3>No users found</h3>
          <p>Try a different search term.</p>
        </div>
      )
      }
    </div>
  );
}

export default Users;