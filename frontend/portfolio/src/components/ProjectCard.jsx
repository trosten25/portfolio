import React from "react";

function ProjectCard(props) {
    return (
        <div className="project-card">
            <img src={`http://localhost:4000/assets/card-images/${props.imageName}`} alt={props.title} className="project-image" />
            <h3 className="project-title">{props.title}</h3>
            <p className="project-description">{props.description}</p>
            <a href={props.projectUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                View Project
            </a>
        </div>
    );
}   

export default ProjectCard;