import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header.jsx";
import { Route } from "react-router-dom";
import ProjectCard from "../components/ProjectCard.jsx";

function createCard(project){  

    return(
    
    <ProjectCard 
        key={project.id}
        title={project.title}
        description={project.description}
        imageName={project.image_name}
        projectUrl={project.project_link}

        />
        
    );
}

function Project() {
    const [data, setData] = useState([]);

      useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/data');
        console.log('API data:', response.data);
        setData(response.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      } 
    };

    fetchData();
  }, []);

    return (
      <div>
         <Header /> 
     
      <section id="project">
        <div>
          
            <div className="project-list">
                {data.map(createCard)}
            </div>
        </div>
        
        </section>
         </div>
    );
}

export default Project;