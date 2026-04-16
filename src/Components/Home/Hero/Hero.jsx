import React from "react";
import image from "../../../assets/phones.jpg";
import style from "./Hero.module.css";

const Hero = () => {
    return(
        <section className={style.hero}>
         <img src={image} alt="image" className={style.image} />
        <div>
        <p>You'll love our quality and affordable phones</p>
        <button className={style.btn}>Buy Now</button>
        </div>
        </section>
    )
}




export default Hero;