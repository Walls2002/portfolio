import styled from "@emotion/styled";

export const AboutWrapper = styled.section`
  margin-top: 6rem;
`;

export const Technologies = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  border-top: 1px solid var(--line);
  border-left: 1px solid var(--line);
`;

export const Tech = styled.li`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
`;

export const TechImg = styled.img`
  height: 22px;
  width: 22px;
  object-fit: contain;
  flex-shrink: 0;
`;

export const TechName = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ink);
`;
