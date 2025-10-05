import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import editor from "../../Assets/Projects/Recipe.png";
import chatify from "../../Assets/Projects/lms.png";

import bitsOfCode from "../../Assets/Projects/ems.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Learning Management System"
              description=" A full-stack web application built with MERN stack that allows users to manage courses, track lessons, and handle user authentication with CRUD operations."
              ghLink="https://github.com/AjayB-13/lms-backend"
              demoLink="https://lmspro.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Employement Management System"
              description="A full-stack web application built with MERN stack that enables organizations to efficiently manage employee data, job roles, payroll, and performance in a centralized platform."
              ghLink="https://github.com/AjayB-13/EmployeeReactTask"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Recipe App"
              description=" It is a dynamic and responsive recipe web app built with React, TailwindCSS, and the TheMealDB API. Users can browse, search, filter, and view full details of recipes."
              ghLink="https://github.com/AjayB-13/Recipe-App"
              demoLink="https://recipeapplication1.netlify.app/"              
            />
          </Col>

         


       
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
