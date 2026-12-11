import React from "react";
import ProjectCard from "./ProjectCard/ProjectCard";
function Projects() {
  return (
    <section className="ProjectWrapper" id="projects">
      <div className="Container">
        <h2 className="SectionTitle">Projects</h2>
        <ProjectCard />
      </div>
    </section>
  );
}

export default Projects;
