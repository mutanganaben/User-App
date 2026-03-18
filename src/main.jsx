import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ThemeProvider from "./context/ThemeContext";
import "./index.css";
import FavoritesProvider from "./context/FavoritesContext.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>
);