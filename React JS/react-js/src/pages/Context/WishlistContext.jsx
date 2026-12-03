
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {

    const [wishlist, setWishlist] = useState([]);

    const addToWishlist = (product) => {

        const alreadyExists = wishlist.some(
            (item) => item.id === product.id
        );

        if (alreadyExists) {
            toast.warning("Product already in wishlist!");
            return;
        }

        setWishlist([...wishlist, product]);
        toast.success("Product added to wishlist!");
    };

    const removeFromWishlist = (id) => {

        setWishlist(
            wishlist.filter((item) => item.id !== id)
        );

        toast.info("Product removed from wishlist!");
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addToWishlist,
                removeFromWishlist
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}
