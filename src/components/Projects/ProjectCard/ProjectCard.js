import React, { useState, useEffect } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { ProjectList, getTechLogo } from "../../../data/ProjectData";
import {
  Card,
  CardLeft,
  CardRight,
  TechCardContainer,
  TechCard,
  TechLogo,
  BtnGroup,
  ImageModal,
  ModalImage,
  ModalClose,
} from "./ProjectCardElements";

function ProjectCard() {
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setZoom(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {ProjectList.map((project) => (
        <Card key={project.title}>
          <CardLeft>
            <button
              type="button"
              onClick={() => setZoom(project)}
              aria-label={`Enlarge ${project.title} screenshot`}
            >
              <img
                src={project.img}
                alt={`${project.title} screenshot`}
                loading="lazy"
              />
            </button>
          </CardLeft>

          <CardRight>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <TechCardContainer>
              {project.tech_stack.map((tech) => {
                const logo = getTechLogo(tech);
                return (
                  <TechCard key={tech}>
                    {logo && <TechLogo src={logo} alt="" />}
                    {tech}
                  </TechCard>
                );
              })}
            </TechCardContainer>
            <BtnGroup>
              {project.github_url.length > 0 && (
                <a
                  className="btn SecondaryBtn"
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
              {project.demo_url.length > 0 && (
                <a
                  className="btn PrimaryBtn"
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit site
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </BtnGroup>
          </CardRight>
        </Card>
      ))}

      {zoom && (
        <ImageModal onClick={() => setZoom(null)}>
          <ModalImage
            src={zoom.img}
            alt={`${zoom.title} screenshot`}
            onClick={(e) => e.stopPropagation()}
          />
          <ModalClose onClick={() => setZoom(null)} aria-label="Close">
            <FiX aria-hidden="true" />
          </ModalClose>
        </ImageModal>
      )}
    </>
  );
}

export default ProjectCard;
