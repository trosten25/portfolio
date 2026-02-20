import React from "react";
import Header from "../components/Header.jsx";
import RightAbout from "../components/RightAbout.jsx";
import LeftAbout from "../components/LeftABout.jsx";



function About(){
    return(<div>
         <Header />
   
        <section id="about">

        <div className="interactive-bg">
          

            <div className="about-box">
            
            <LeftAbout />
            <RightAbout />
            
            </div>
        </div>
        </section>
         </div>

    );
}

export default About;