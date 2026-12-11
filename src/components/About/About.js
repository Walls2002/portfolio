import React from "react";
import { stackList } from "../../data/ProjectData";
import {
  Technologies,
  Tech,
  TechImg,
  TechName,
  AboutWrapper,
} from "./AboutElements";

function About() {
  return (
    <AboutWrapper id="about">
      <div className="Container">
        <h2 className="SectionTitle">About Me</h2>
        <div className="AboutBio">
          <p>
            Hello! I'm <strong>Wally Gaynor</strong>, a dedicated and
            passionate software developer based in Quezon City, Philippines,
            and a proud graduate of Quezon City University – Main Campus,
            holding a Bachelor of Science in Information Technology.
          </p>

          <p>
            I have built a solid foundation in programming through both
            academic training and hands-on development experience. My
            technical skill set includes React.js, JavaScript, TypeScript, PHP,
            Java (with a focus on Spring Boot), HTML, CSS, and back-end
            technologies such as MySQL and Node.js. I am also highly proficient
            in modern UI frameworks like Tailwind CSS and Bootstrap, allowing
            me to design and develop responsive, visually appealing, and
            user-friendly web applications.
          </p>

          <p>
            In addition to custom web development, I also build and customize
            websites using <strong>WordPress</strong> with{" "}
            <strong>Elementor</strong>, creating flexible, easy-to-manage, and
            performance-optimized sites tailored to client needs.
          </p>

          <p>
            Today I work with Australian companies. At{" "}
            <strong>Collings Real Estate</strong> I build their buyer portal,
            agent CRM and an AI-powered SEO platform with React, Django,
            Node.js and Claude. At <strong>Durable Systems</strong> I build
            brand landing pages and run SEO, analytics and lead tracking, and
            I'm building AI agents that help their sales team follow up
            faster. I also build Next.js sites for clients in Norway and the
            US.
          </p>

          <p>
            Programming is more than just a career for me—it's a passion. I
            enjoy solving complex problems, optimizing performance, and
            constantly exploring new tools and frameworks to stay at the
            forefront of the ever-evolving tech industry.
          </p>
        </div>

        <h3 className="ToolsHeading">Tools I work with</h3>

        <Technologies>
          {stackList.map((stack) => (
            <Tech key={stack.name}>
              <TechImg src={stack.img} alt="" loading="lazy" />
              <TechName>{stack.name}</TechName>
            </Tech>
          ))}
        </Technologies>
      </div>
    </AboutWrapper>
  );
}

export default About;
