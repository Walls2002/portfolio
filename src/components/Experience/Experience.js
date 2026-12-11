import React from "react";
import {
  ExperienceWrapper,
  ExperienceList,
  Entry,
  EntryMeta,
  Duration,
  Location,
  EntryBody,
  CompanyName,
  JobTitle,
  Description,
  Achievements,
  Achievement,
  TechStack,
} from "./ExperienceElements";

function Experience() {
  const experienceData = [
    {
      company: "Collings Real Estate",
      position: "Full Stack & AI Developer",
      location: "Australia · Remote",
      duration: "2026–Present",
      description:
        "Building the software behind an Australian real estate agency: a buyer portal, an agent CRM, and an AI-driven SEO platform for its websites.",
      achievements: [
        "Built the Collings Buyer Portal and internal CRM (React, Django, PostgreSQL), integrated so that agent updates in the CRM flow straight into each buyer's portal.",
        "Developed CRM features for buyer intent scoring, call prioritisation, and analytics such as cost per lead and suburb market intelligence.",
        "Started the Collings AI-SEO platform and built its core: a 24/7 bot that writes and publishes WordPress content, improves Rank Math scores, and schedules jobs with retries, plus Search Console and GA4 dashboards.",
        "Extended the platform with multi-industry profiles and support for API-published sites, all operated through a Claude-powered chat interface.",
        "Built and launched the GeeVee landing page (React 19, TanStack Start, Supabase), including a token-secured publishing API that the AI-SEO platform uses to push articles.",
      ],
      technologies: [
        "React",
        "Django",
        "PostgreSQL",
        "Node.js",
        "MongoDB",
        "Claude API",
        "TailwindCSS",
        "WordPress",
      ],
    },
    {
      company: "Durable Systems",
      position: "Web & Marketing Technology Developer",
      location: "Melbourne, Australia · Remote",
      duration: "2026–Present",
      description:
        "Own the web presence, SEO and marketing technology for an architectural aluminium supplier and its brands: Duraglaze, Duraclad, Durapanel and Durabox.",
      achievements: [
        "Designed and built brand landing pages for Durabox and Durapanel in React, then converted them into self-contained WordPress templates that match the React builds pixel for pixel.",
        "Run SEO for durablesystems.com.au: new product landing pages, schema markup, internal linking, IndexNow and Search Console indexing, and Semrush rank tracking for Melbourne keywords.",
        "Set up end-to-end lead tracking with GTM, GA4 lead events, Meta Pixel and the Conversions API, with first-touch source attribution written into Zoho CRM.",
        "Set up Zoho CRM and Campaigns and built email campaigns aimed at architects, builders and developers.",
        "Building an AI sales workforce in Node.js: WhatsApp-commanded agents that chase quotes and draft outreach to new builders, with human approval before anything is sent.",
      ],
      technologies: [
        "WordPress",
        "Elementor",
        "React",
        "Node.js",
        "GA4",
        "Google Tag Manager",
        "Zoho CRM",
        "SEO",
      ],
    },
    {
      company: "Apollo Software Corp.",
      position: "Full Stack Developer",
      location: "Makati City, Philippines",
      duration: "2024–2026",
      description:
        "Developed and maintained a comprehensive freight tracking and management system, improving operational efficiency and customer satisfaction.",
      achievements: [
        "Develop and maintain full-stack web applications, ensuring seamless integration between front-end interfaces and back-end systems.",
        "Collaborate with cross-functional teams to design, implement, and enhance user-friendly, responsive, and scalable features",
        "Manage a mobile application built with Java and Maven, supporting inventory management processes for 7-Eleven stores and assisting staff in real-time tracking and updates.",
        "Handle development and enhancements for 7-Eleven’s Point of Sale (POS) system, ensuring functionality, reliability, and user efficiency.",
      ],
      technologies: [
        "TypeScript",
        "VueJs",
        "TailwindCSS",
        "Node.js",
        "MySQL",
        "Spring Boot",
        "Java",
      ],
    },
    {
      company: "Freelance Projects",
      position: "Full Stack Developer",
      location: "Remote",
      duration: "2022–Present",
      description:
        "Design and build websites and web systems for businesses and institutions in the Philippines, Australia, Norway and the US, tailored to each client's needs.",
      achievements: [
        "Designed and built marketing sites for a Norwegian home builder (Boliér), a Chicago child care centre, a Bronx HVAC contractor and a New York towing company with Next.js, React and Tailwind",
        "Built WordPress sites for Australian businesses in cleaning, healthcare and construction",
        "Developed Point of Sale system for local retail stores",
        "Created attendance monitoring system using barcode technology",
        "Built university student portal with comprehensive information management",
        "Delivered projects on time with 100% client satisfaction rate",
      ],
      technologies: [
        "Next.js",
        "React",
        "TailwindCSS",
        "WordPress",
        "PHP",
        "JavaScript",
        "jQuery",
        "Bootstrap",
        "HTML",
        "CSS",
        "MySQL",
      ],
    },
  ];

  return (
    <ExperienceWrapper id="experience">
      <div className="Container">
        <h2 className="SectionTitle">Work Experience</h2>
        <ExperienceList>
          {experienceData.map((exp) => (
            <Entry key={exp.company}>
              <EntryMeta>
                <Duration>{exp.duration}</Duration>
                <Location>{exp.location}</Location>
              </EntryMeta>
              <EntryBody>
                <CompanyName>{exp.company}</CompanyName>
                <JobTitle>{exp.position}</JobTitle>
                <Description>{exp.description}</Description>
                <Achievements>
                  {exp.achievements.map((achievement) => (
                    <Achievement key={achievement}>{achievement}</Achievement>
                  ))}
                </Achievements>
                <TechStack>{exp.technologies.join(" · ")}</TechStack>
              </EntryBody>
            </Entry>
          ))}
        </ExperienceList>
      </div>
    </ExperienceWrapper>
  );
}

export default Experience;
