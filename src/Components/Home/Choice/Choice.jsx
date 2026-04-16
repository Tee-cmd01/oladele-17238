import React from "react";
import image from "../../../assets/phone logo 2.png"
import picture from "../../../assets/phone logo3.png"
import pic from "../../../assets/phone logo4.png"
import style from "../Choice/Choice.module.css"

const Choice = () => {
    return(
        <section>
        <h1>Your Favourite companies partner with us</h1>
        <div className={style.pics}>
        <img src={image} alt="logo" className={style.pic} />
        <img src={picture} alt="logo" className={style.picture} />
        <img src={pic} alt="logo" className={style.pic} />
        </div>
        </section>
    )
}

export default Choice;