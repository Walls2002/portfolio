import styled, { keyframes } from "styled-components";

/* The one authored moment: the headline settles from Archivo's wide cut
   into the semi-condensed display cut. Text stays legible throughout. */
const settle = keyframes`
  from {
    font-stretch: 118%;
    letter-spacing: 0.01em;
  }
  to {
    font-stretch: var(--display-stretch);
    letter-spacing: -0.035em;
  }
`;

export const HeroContainer = styled.div`
  padding-top: 3rem;
  padding-bottom: 5rem;
  display: flex;
  flex-direction: column;
`;

export const Available = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ink-soft);
  padding-bottom: 2rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid var(--line);

  span.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }
`;

export const HeroWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 3rem;

  @media screen and (max-width: 992px) {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 2.5rem;
  }
`;

export const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  flex: 1.6;

  h1 {
    font-size: clamp(3.25rem, 9vw, 6rem);
    line-height: 0.92;
    font-weight: 800;
    font-stretch: var(--display-stretch);
    letter-spacing: -0.035em;
    color: var(--ink);
    animation: ${settle} 1.1s var(--ease-out) both;
  }

  p.role {
    font-size: clamp(1.2rem, 2.4vw, 1.5rem);
    font-weight: 600;
    font-stretch: 90%;
    line-height: 1.3;
    color: var(--accent-ink);
    margin-top: 1.5rem;
    margin-bottom: 1.25rem;
    max-width: 30ch;
  }

  p {
    font-size: 1.075rem;
    line-height: 1.7;
    color: var(--ink-soft);
    max-width: 46ch;
  }
`;

export const HeroRight = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  @media screen and (max-width: 992px) {
    justify-content: flex-start;
  }
`;

export const Image = styled.img`
  height: 300px;
  width: auto;

  @media screen and (max-width: 992px) {
    height: 200px;
  }
`;
