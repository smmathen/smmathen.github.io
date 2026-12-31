import React from "react";
import AeroCheck from "../assets/aerocheck.jpg";
import WorkCard from "./WorkCard";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import StandingsTable from "./StandingsTable";
import { careerStandings, projects } from "../data/broadcastData";

const Work = () => {
  const featured = projects.find((p) => p.tier === "featured");
  const recent = projects.filter((p) => p.tier === "recent");
  const archive = projects.filter((p) => p.tier === "archive");

  const archiveRows = archive.map((project, index) => ({
    rank: index + 1,
    team: project.title,
    role: project.description,
    season: project.season,
    change: null,
    links: project.links,
  }));

  return (
    <div name="work" className="w-full text-broadcast-slate py-16 md:py-20">
      <div className="max-w-[1000px] mx-auto px-6 md:px-8">
        <Reveal>
          <SectionHeader
            title="Career Standings"
            tag="LEAGUE"
            subtitle="Experience table — ranked by most recent season."
          />
        </Reveal>

        <Reveal>
          <StandingsTable rows={careerStandings} />
        </Reveal>

        {featured && (
          <Reveal className="mt-8">
            <WorkCard
              featured
              backgroundImage={AeroCheck}
              title={featured.title}
              description={featured.description}
              links={featured.links}
            />
          </Reveal>
        )}

        <Reveal className="mt-8">
          <p className="swiss-label mb-3">Latest Builds</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recent.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <p className="swiss-label mb-3">Earlier Projects</p>
          <StandingsTable rows={archiveRows} />
        </Reveal>
      </div>
    </div>
  );
};

export default Work;
