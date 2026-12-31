import React, { useState } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaGoodreadsG } from "react-icons/fa";
import { BsFillPersonLinesFill } from "react-icons/bs";
import Logo from "../assets/logo.png";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";
import useReducedMotion from "../hooks/useReducedMotion";
import { getScrollProps } from "../constants/scroll";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  const navLinkClass =
    "text-[12px] font-bold uppercase tracking-[0.16em] text-broadcast-slate hover:text-broadcast-crimson transition-colors cursor-pointer";

  const socialRailItemClass =
    "group w-[160px] h-[48px] flex items-center -translate-x-[100px] hover:-translate-x-[10px] transition duration-200 bg-broadcast-bg border border-l-0 border-broadcast-ink/20 hover:border-broadcast-crimson hover:text-broadcast-crimson";

  const socialLinkClass =
    "flex items-center w-full h-full pl-4 pr-3 text-broadcast-slate group-hover:text-broadcast-crimson transition-colors justify-between";

  const socialLabelClass =
    "whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[11px] font-bold uppercase tracking-[0.12em]";

  const scrollProps = getScrollProps(useReducedMotion());

  return (
    <div className="fixed top-9 z-50 w-full h-14 flex justify-between items-center px-6 md:px-8 bg-broadcast-bg border-b border-broadcast-ink/20 text-broadcast-slate">
      <div>
        <Link to="home" {...scrollProps}>
          <img
            className="logo cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            src={Logo}
            alt="Logo"
            width={130}
            height={32}
          />
        </Link>
      </div>

      <ul className="hidden md:flex items-center ml-auto">
        <li>
          <Link to="home" {...scrollProps} className={navLinkClass}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about" {...scrollProps} className={navLinkClass}>
            About
          </Link>
        </li>
        <li>
          <Link to="skills" {...scrollProps} className={navLinkClass}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="work" {...scrollProps} className={navLinkClass}>
            Work
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-3 z-50">
        <ThemeToggle />
        <button type="button" className="md:hidden" onClick={handleClick} aria-label="Toggle menu">
          {!nav ? <FaBars /> : <FaTimes />}
        </button>
      </div>

      <ul
        className={
          !nav
            ? "hidden"
            : "fixed inset-0 z-40 bg-broadcast-bg flex flex-col justify-center items-center"
        }
      >
        <li className="py-6 text-3xl">
          <Link onClick={handleClick} to="home" {...scrollProps} className={navLinkClass}>
            Home
          </Link>
        </li>
        <li className="py-6 text-3xl">
          <Link onClick={handleClick} to="about" {...scrollProps} className={navLinkClass}>
            About
          </Link>
        </li>
        <li className="py-6 text-3xl">
          <Link onClick={handleClick} to="skills" {...scrollProps} className={navLinkClass}>
            Skills
          </Link>
        </li>
        <li className="py-6 text-3xl">
          <Link onClick={handleClick} to="work" {...scrollProps} className={navLinkClass}>
            Work
          </Link>
        </li>
      </ul>

      <div className="hidden lg:flex fixed flex-col top-[40%] left-0">
        <ul>
          <li className={socialRailItemClass}>
            <a
              className={socialLinkClass}
              href="https://www.linkedin.com/in/shawn-mathen/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className={socialLabelClass}>LinkedIn</span>
              <FaLinkedin size={20} className="shrink-0" />
            </a>
          </li>
          <li className={`${socialRailItemClass} -mt-px`}>
            <a
              className={socialLinkClass}
              href="https://github.com/smmathen"
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className={socialLabelClass}>GitHub</span>
              <FaGithub size={20} className="shrink-0" />
            </a>
          </li>
          <li className="group w-[180px] h-[48px] flex items-center -translate-x-[120px] hover:-translate-x-[10px] transition duration-200 bg-broadcast-bg border border-l-0 border-broadcast-ink/20 hover:border-broadcast-crimson -mt-px">
            <a
              className={socialLinkClass}
              href="https://www.goodreads.com/user/show/173531074-shawn-mathen"
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className={socialLabelClass}>Goodreads</span>
              <FaGoodreadsG size={20} className="shrink-0" />
            </a>
          </li>
          <li className={`${socialRailItemClass} -mt-px`}>
            <a
              className={socialLinkClass}
              href="https://drive.google.com/file/d/1dp41kQIvg0yMUOGomF22Wo_00YnLs9iu/view?usp=sharing"
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className={socialLabelClass}>Resume</span>
              <BsFillPersonLinesFill size={20} className="shrink-0" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
