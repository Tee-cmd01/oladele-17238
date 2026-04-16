import react from "react";
import Navigation from "../Components/Navigation/Navigation";
import Footer from "../Components/Footer/Footer";
import { Outlet } from "react-router-dom";


export const Layout = () => {
    return(
        <>        
        <Navigation />
        <Outlet />
        <Footer />
        </>


    )
}