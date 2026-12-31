import React from "react";
import { BiTennisBall } from "react-icons/bi";
import { FaGithub } from "react-icons/fa";
import { HiArrowNarrowRight, HiOutlineDocumentText } from "react-icons/hi";
import { IoLogoLinkedin } from "react-icons/io5";
import { Link } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import LiveBadge from "./LiveBadge";
import useReducedMotion from "../hooks/useReducedMotion";
import { getScrollProps } from "../constants/scroll";

const Home = ({ onOpenTennis }) => {
  const currentYear = new Date().getFullYear();
  const reducedMotion = useReducedMotion();

  return (
    <div name="home" className="w-full min-h-screen relative pt-9 flex flex-col">
      <div className="flex-1 flex items-center max-w-[1100px] w-full mx-auto px-6 md:px-8 pt-[4.25rem] pb-6">
        <div className="card-broadcast relative w-full p-6 md:p-8">
          <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-1 mb-5">
            <LiveBadge />
            <span className="swiss-label tabular-nums">
              Career / Season {currentYear}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 mb-5 items-end">
            <div className="lg:col-span-7">
              <p className="swiss-label mb-1.5">Developer</p>
              <h1 className="text-[length:clamp(1rem,calc(12.5vw-14px),2.25rem)] sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-broadcast-ink leading-none whitespace-nowrap">
                Shawn Mathen
              </h1>
            </div>

            <div className="lg:col-span-5 lg:border-l border-broadcast-ink/20 lg:pl-6">
              <p className="swiss-label mb-1.5">Position</p>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-broadcast-crimson leading-tight min-h-[2rem]">
                {reducedMotion ? (
                  "Software Engineer"
                ) : (
                  <span className="grid">
                    {/* Reserves the longest title's height so typing never moves the card. */}
                    <span aria-hidden="true" className="invisible [grid-area:1/1]">
                      Software Engineer|
                    </span>
                    <TypeAnimation
                      className="[grid-area:1/1]"
                      sequence={[
                        "Software Engineer",
                        3000,
                        "Pickleballer",
                        3000,
                        "Aggie",
                        3000,
                      ]}
                      speed={20}
                      repeat={Infinity}
                    />
                  </span>
                )}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-5 py-4 border-y border-broadcast-ink/20">
            <div>
              <p className="swiss-label mb-1">School</p>
              <p className="text-lg md:text-xl font-bold uppercase tracking-tight text-broadcast-ink tabular-nums">
                Texas A&M &apos;24
              </p>
            </div>
            <div>
              <p className="swiss-label mb-1">Team</p>
              <p className="text-lg md:text-xl font-bold uppercase tracking-tight text-broadcast-ink">
                JPMC
              </p>
            </div>
          </div>

          <p className="text-[15px] md:text-base leading-relaxed text-broadcast-body mb-6 max-w-3xl">
            Howdy folks! I am a software developer at JPMorganChase. I graduated
            from Texas A&M University in 2024 with a degree in computer science.
            I&apos;ve previously worked at USAA and IBM. I have interests in
            applying machine learning and artificial intelligence to solve
            real-world problems.
          </p>

          <div className="grid grid-cols-3 max-w-[130px] lg:hidden mb-4">
            <a
              href="https://www.linkedin.com/in/shawn-mathen/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <IoLogoLinkedin className="text-broadcast-slate" size={28} />
            </a>
            <a href="https://github.com/smmathen" aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub className="text-broadcast-ink" size={28} />
            </a>
            <a
              href="https://drive.google.com/file/d/1dp41kQIvg0yMUOGomF22Wo_00YnLs9iu/view?usp=sharing"
              aria-label="Resume"
              target="_blank"
              rel="noreferrer noopener"
            >
              <HiOutlineDocumentText className="text-broadcast-ink" size={28} />
            </a>
          </div>

          <Link to="work" {...getScrollProps(reducedMotion)}>
            <button className="swiss-btn group">
              View Work
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                <HiArrowNarrowRight className="ml-3" />
              </span>
            </button>
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenTennis}
        aria-label="Open Tennis Pong"
        title="Tennis Pong"
        className="absolute bottom-5 right-5 w-9 h-9 border border-broadcast-ink/20 flex items-center justify-center opacity-50 hover:opacity-100 hover:border-broadcast-amber transition-all"
      >
        <BiTennisBall className="text-broadcast-amber" size={16} />
      </button>
    </div>
  );
};

export default Home;
