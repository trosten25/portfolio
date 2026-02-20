import React from "react";
import Header from "../components/Header.jsx";
import BackgroundElement from "../components/BackgroundElement.jsx";
import LeftHome from "../components/LeftHome.jsx";
import RightHome from "../components/RightHome.jsx";



function Home(){
    return(
       
        <div>
            
            <Header />
            
            <section id="home">
            <div className="home-div">
            <LeftHome className="left-design" />
            <BackgroundElement className="right-design"/>
            
            <RightHome/>
            </div>
            
            </section>
            

        </div>

    );
}

export default Home;