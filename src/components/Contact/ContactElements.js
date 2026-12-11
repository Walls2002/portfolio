import styled from "@emotion/styled";

export const ContactWrapper = styled.section`
  margin: 6rem 0 0;
`;

export const EmailRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem 2rem;

  .actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
`;

export const Email = styled.a`
  font-size: clamp(1.35rem, 4vw, 2.5rem);
  font-weight: 700;
  font-stretch: var(--display-stretch);
  letter-spacing: -0.02em;
  color: var(--ink);
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.18em;

  &:hover {
    color: var(--accent-ink);
  }
`;

export const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 12px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 2px;
  background: transparent;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--ink);
  }
`;
