import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import styled from "@emotion/styled";

const SocialContainer = styled.div`
  position: fixed;
  top: 48%;
  left: 1.5rem;
  transform: translateY(-50%);

  ul {
    display: block;
  }

  .item + .item {
    margin-top: 1rem;
  }

  a {
    font-size: 1.6rem;
    color: var(--ink-soft);
    &:hover {
      color: var(--accent);
    }
  }

  /* below 1000px the footer carries the same links */
  @media screen and (max-width: 1000px) {
    display: none;
  }
`;
function FixSocialIcon() {
  return (
    <SocialContainer>
        <ul>
          <li className="item">
            <a
              href="https://www.linkedin.com/in/wallie-gaynor-26b0a7223/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </li>
          <li className="item">
            <a
              href="https://github.com/Walls2002"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </li>
        </ul>
    </SocialContainer>
  );
}

export default FixSocialIcon;
