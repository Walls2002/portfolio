import { FaBars } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import styled from "@emotion/styled";

export const Nav = styled.nav`
  background: transparent;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10;
`;

export const NavLink = styled(ScrollLink)`
  position: relative;
  color: var(--ink-soft);
  display: flex;
  font-size: 0.95rem;
  font-weight: 500;
  align-items: center;
  height: 100%;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    bottom: 30px;
    left: 0;
    width: 100%;
    height: 1px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s var(--ease-out);
  }

  &:hover {
    color: var(--ink);
  }

  &:hover::after {
    transform: scaleX(1);
  }
`;

export const Logo = styled("div")`
  display: inline-flex;
  align-items: center;

  img {
    width: 90px;
    height: auto;
    display: block;
    /* logo file is solid white; recolor to ink so it reads on the light header */
    filter: brightness(0);
  }
`;

export const Bars = styled(FaBars)`
  display: none;
  color: var(--ink);
  font-size: 1.5rem;
  cursor: pointer;
  @media screen and (max-width: 768px) {
    display: block;
  }
`;

export const NavMenu = styled.div`
  display: flex;
  align-items: center;

  .menu-item + .menu-item {
    margin-left: 1.75rem;
  }
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavBtn = styled.div`
  display: flex;
  align-items: center;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;
