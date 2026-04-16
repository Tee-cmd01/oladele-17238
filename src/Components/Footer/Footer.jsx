import react from "react";
import image from "../../assets/phone-logo.jpg"
import style from "../Footer/Footer.module.css"

const Footer = () => {
    return(
        <footer>
            <div>
                <h3>Contact Us</h3>
                <h3>&Copy; 2025 All rights reserved</h3>
                 <img src={image} alt="image" className={style.footerimage} />
            </div>
        </footer>
    )
}

export default Footer;