import React from "react";
import Python from "../assets/python.png";
import CPP from "../assets/cpp.png";
import Java from "../assets/java.png";
import AWS from "../assets/aws.png";
import ReactImg from "../assets/react.png";
import Dotnet from "../assets/dotnet.jpg";
import SkillCard from "./SkillCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { skillStats } from "../data/broadcastData";

const skillImages = {
  python: Python,
  cpp: CPP,
  java: Java,
  aws: AWS,
  react: ReactImg,
  dotnet: Dotnet,
};

const Skills = () => {
  return (
    <div name="skills" className="w-full text-broadcast-slate py-16 md:py-20">
      <div className="max-w-[1000px] mx-auto px-6 md:px-8">
        <Reveal>
          <SectionHeader
            title="The Roster"
            tag="SEASON"
            subtitle="Technologies on the active lineup — jersey, position, and tenure."
          />
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-4">
            {skillStats.map((skill) => (
              <SkillCard
                key={skill.skillName}
                imgSrc={skillImages[skill.imgKey]}
                altText={`${skill.skillName} icon`}
                skillName={skill.skillName}
                position={skill.position}
                role={skill.role}
                jersey={skill.jersey}
                seasons={skill.seasons}
                featured={skill.featured}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Skills;
