import styled from "@emotion/styled";

export const ExperienceWrapper = styled.section`
  margin-top: 6rem;
`;

export const ExperienceList = styled.ol`
  display: flex;
  flex-direction: column;
`;

/* Ledger row: dates and place on the left, the work on the right */
export const Entry = styled.li`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 2.5rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--line);

  &:first-of-type {
    border-top: none;
    padding-top: 0.5rem;
  }

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 2rem 0;
  }
`;

export const EntryMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-top: 0.45rem;

  @media screen and (max-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    padding-top: 0;
  }
`;

export const Duration = styled.span`
  font-size: 0.95rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
`;

export const Location = styled.span`
  font-size: 0.9rem;
  color: var(--ink-soft);
`;

export const EntryBody = styled.div`
  max-width: 68ch;
`;

export const CompanyName = styled.h3`
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  font-weight: 700;
  font-stretch: var(--display-stretch);
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: var(--ink);
`;

export const JobTitle = styled.p`
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--accent-ink);
  margin-top: 0.3rem;
`;

export const Description = styled.p`
  color: var(--ink-soft);
  line-height: 1.7;
  margin-top: 1rem;
`;

export const Achievements = styled.ul`
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const Achievement = styled.li`
  position: relative;
  padding-left: 1.4rem;
  color: var(--ink);
  line-height: 1.6;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.8em;
    width: 0.65rem;
    height: 1px;
    background: var(--accent);
  }
`;

export const TechStack = styled.p`
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--line);
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--ink-soft);
`;
