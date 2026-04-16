import React from "react";
import logo from "../../assets/phone-logo.jpg";
import style from "./Navigation.module.css";

const Navigation = () => {
    return(
        <nav>
            <img src={logo} alt="logo" className={style.image} /> 
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Features</li>
                <li>Info</li>
            </ul>

            <ul>
                <li><button>Log In</button></li>
                <li><button>Sign Up</button></li>
            </ul>
        </nav>
    )
}

export default Navigation;