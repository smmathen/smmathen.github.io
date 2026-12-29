import React from "react";
import { ChartTimelineIcon, PlayCircleIcon, StarShootingIcon } from "./icons";

const tagStyles = {
  FEATURED: {
    border: "border-l-broadcast-amber",
    Icon: StarShootingIcon,
  },
  ANALYSIS: {
    border: "border-l-broadcast-crimson",
    Icon: ChartTimelineIcon,
  },
  VIDEO: {
    border: "border-l-broadcast-slate",
    Icon: PlayCircleIcon,
  },
};

const StoryCard = ({ tag, title, excerpt, featured = false }) => {
  const styles = tagStyles[tag] || tagStyles.ANALYSIS;
  const { Icon } = styles;

  return (
    <article
      className={`card-broadcast flex flex-col h-full border-l-2 ${styles.border} p-5`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        {tag && <span className="swiss-tag">{tag}</span>}
        <Icon
          color="#9A9188"
          size={featured ? 22 : 18}
          className="flex-shrink-0"
        />
      </div>
      <h3
        className={`font-bold uppercase tracking-tight text-broadcast-white mb-2 leading-tight ${
          featured ? "text-xl md:text-2xl" : "text-lg"
        }`}
      >
        {title}
      </h3>
      <p className="text-[15px] leading-relaxed text-broadcast-body flex-grow">
        {excerpt}
      </p>
    </article>
  );
};

export default StoryCard;
