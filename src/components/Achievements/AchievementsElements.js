import styled from "@emotion/styled";

export const AchievementsWrapper = styled.section`
  margin-top: 6rem;
  background: var(--paper-2);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 5rem 0 4rem;
`;

export const AchievementsList = styled.ol`
  display: flex;
  flex-direction: column;
`;

export const AchievementRow = styled.li`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 2.5rem;
  padding: 2rem 0;
  border-top: 1px solid var(--line);

  &:first-of-type {
    border-top: none;
    padding-top: 0.5rem;
  }

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
`;

export const AchievementDate = styled.span`
  padding-top: 0.3rem;
  font-size: 0.95rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
`;

export const AchievementTitle = styled.h3`
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  font-weight: 700;
  font-stretch: var(--display-stretch);
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: var(--ink);
`;

export const AchievementDescription = styled.p`
  max-width: 68ch;
  margin-top: 0.6rem;
  color: var(--ink-soft);
  line-height: 1.7;
`;
