import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      style={{
        padding: "10px",
        borderBottom: "1px solid gray"}}
    >
      <Link to="/">Home</Link> | {" "}
      <Link to="/users">Users</Link> | {" "}
      <Link to="/favorites">Favorites</Link>
      
      <h4>React Users App</h4>
      <button onClick={toggleTheme}>
        Toggle Theme 
      </button>
    </nav>
  );
}

export default Navbar;