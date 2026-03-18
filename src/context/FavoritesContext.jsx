import { createContext, useState } from "react";

export const FavoritesContext = createContext();

function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    const addFavorite = (user) => {
        setFavorites((prev) => {
            const exists = prev.find((u) => u.id === user.id);
            if (exists) 
                return prev;
            return [...prev, user];
        });
    };

    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter((u) => u.id !== id));

    };
    const toggleFavorite = (user) => {
  setFavorites((prev) => {
    const exists = prev.find((u) => u.id === user.id);

    if (exists) {
      return prev.filter((u) => u.id !== user.id); // remove
    } else {
      return [...prev, user]; // add
    }
  });
};

    return (
        <FavoritesContext.Provider
          value={{ favorites, toggleFavorite }}
        > 
          {children}
        </FavoritesContext.Provider>

    );
}

export default FavoritesProvider;