import styled from "@emotion/styled";

export const Card = styled.article`
  display: grid;
  gap: 2.5rem;
  padding: 3rem 0;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--line);
  align-items: center;

  &:first-of-type {
    border-top: none;
    padding-top: 0.5rem;
  }

  @media (min-width: 992px) {
    grid-template-columns: 1.1fr 1fr;
    gap: 3.5rem;
  }
`;

export const CardLeft = styled.div`
  order: 2;

  @media (min-width: 992px) {
    order: 0;
  }

  button {
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 2px;
    background: var(--card);
    overflow: hidden;
    cursor: zoom-in;
  }

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    transition: transform 0.6s var(--ease-out);
  }

  button:hover img {
    transform: scale(1.02);
  }
`;

export const CardRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  h3 {
    font-size: clamp(1.6rem, 3vw, 2.1rem);
    font-weight: 700;
    font-stretch: var(--display-stretch);
    letter-spacing: -0.02em;
    color: var(--ink);
    line-height: 1.05;
  }

  p {
    max-width: 60ch;
    margin-top: 0.9rem;
    margin-bottom: 1.5rem;
    color: var(--ink-soft);
    line-height: 1.7;
  }
`;

export const BtnGroup = styled.div`
  margin-top: 1.75rem;
  display: flex;
  align-items: center;
`;

export const TechCardContainer = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const TechCard = styled.li`
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 4px 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--ink-soft);
`;

export const TechLogo = styled.img`
  width: 14px;
  height: 14px;
  object-fit: contain;
  filter: grayscale(1) contrast(1.1) brightness(0.55);
`;

export const ImageModal = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(26, 24, 19, 0.88);
  z-index: 1000;
  cursor: zoom-out;
`;

export const ModalImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
  border-radius: 2px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  cursor: default;
`;

export const ModalClose = styled.button`
  position: fixed;
  top: 20px;
  right: 24px;
  display: flex;
  padding: 6px;
  background: transparent;
  border: none;
  color: var(--paper);
  font-size: 1.75rem;
  cursor: pointer;
  z-index: 1001;
`;
