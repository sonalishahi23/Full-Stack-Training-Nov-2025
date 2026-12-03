import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

function MainLayout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />

            <ToastContainer
                position="top-right"
                autoClose={2000}
                theme="light"
            />
        </>
    );
}

export default MainLayout;