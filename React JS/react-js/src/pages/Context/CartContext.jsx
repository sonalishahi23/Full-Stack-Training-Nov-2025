
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

export function CartProvider({ children }) {

    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity = 1) => {

        const existingProduct = cart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            );

            toast.info("Cart quantity updated!");

        } else {

            setCart([
                ...cart,
                { ...product, quantity }
            ]);

            toast.success("Product added to cart!");
        }
    };

    const updateQuantity = (id, quantity) => {

        if (quantity < 1) return;

        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            )
        );

        toast.info("Quantity updated!");
    };

    const removeFromCart = (id) => {

        setCart(
            cart.filter((item) => item.id !== id)
        );

        toast.info("Product removed from cart!");
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeFromCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
