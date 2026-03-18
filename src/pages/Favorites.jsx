import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import UserCard from "../components/UserCard";

function Favorites(){
    const { favorites } = useContext(FavoritesContext);

    return (
        <div>
            <h4>Favorites</h4>
            {favorites.length > 0 ? (
                favorites.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))
            ) : (
                <p>No favorite yet</p>
            )}
        </div>
    );
}

export default Favorites;