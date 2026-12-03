
import { createBrowserRouter, RouterProvider } from "react-router";

import MainLayout from "../layouts/MainLayout";


import Home from "../pages/Home";


import Shop from "../pages/Shop/Shop";
import ProductDetails from "../pages/Shop/ProductDetails";
import Cart from "../pages/Shop/Cart";
import Wishlist from "../pages/Shop/Wishlist";
import Checkout from "../pages/Shop/checkout";
import Login from "../pages/MyAccount/Login";
import Register from "../pages/MyAccount/Register";
import Account from "../pages/MyAccount/Account";
import Contact from "../pages/Contact";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "shop",
                element: <Shop />
            },
            {
                path: "product-details",
                element: <ProductDetails />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "wishlist",
                element: <Wishlist />
            },
            {
                path: "checkout",
                element: <Checkout />
            },
            {
                path: "login",
                element: <Login />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "account",
                element: <Account />
            },
            {
                path: "/contact",
                element: <Contact />,
            }
        ]
    }
]);

function AppRouter() {
    return <RouterProvider router={router} />;
}

export default AppRouter;