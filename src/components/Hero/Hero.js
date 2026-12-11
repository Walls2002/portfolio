import React, { useState } from "react";
import Dropdown from "../Dropdown/Dropdown";
import Header from "../Header/Header";
import {
  HeroContainer,
  HeroWrapper,
  HeroLeft,
  HeroRight,
  Available,
  Image,
} from "./HeroElements";

function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <main>
      <Dropdown isOpen={isOpen} toggle={toggle} />
      <Header toggle={toggle} />
      <HeroContainer className="Container">
        <Available>
          <span className="dot" aria-hidden="true" />
          Available for work · Quezon City, PH
        </Available>
        <HeroWrapper>
          <HeroLeft>
            <h1>Hi, I&rsquo;m Wally.</h1>
            <p className="role">
              Full-stack developer building web apps, CRMs and AI tools.
            </p>
            <p>
              I design and build responsive, performance-minded web
              applications from front-end interface to back-end system.
            </p>
          </HeroLeft>
          <HeroRight>
            <Image src="/man-svgrepo-com.svg" alt="" />
          </HeroRight>
        </HeroWrapper>
      </HeroContainer>
    </main>
  );
}

export default Hero;
