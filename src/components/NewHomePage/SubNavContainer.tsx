import { useState } from "react";
import OverviewNew from "./OverviewNew";
import Download from "../ConceptDocument/Download";
import Reveal from "../../animation/Reveal";
import TheHackathon from "../Hackathon/TheHackathon";
import WhyAi4Election from "../Hackathon/WhyAi4Election";
import TheChallenge from "../Hackathon/TheChallenge";
import ChallengeArea from "../Hackathon/ChallengeArea";
import WhyParticipate from "../Hackathon/WhyParticipate";
import Eligibility from "../Hackathon/Eligibility";
import WhatMatters from "../Hackathon/WhatMatters";
import FaqContainer from "../Faq/FaqContainer";

const tabs = [
  "Overview",
  "Technical Briefs",
  "Concept Document",
  "FAQs",
  "Hackathon",
];

function SubNavContainer() {
  const [activeSubnav, setActiveSubnav] = useState("Overview");

  function handleTabChange(tab: string) {
    if (tab === "Technical Briefs") {
      window.open(
        "https://github.com/Rise-Networks-AI-Labs/-AI4Elections-Hackathon/blob/main/docs/03_onboarding/onboarding_guide.md",
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    setActiveSubnav(tab);
  }

  return (
    <>
      <nav className=" bg-accent-orange py-7 sm:py-15 px-4 sm:px-10">
  <div
    className=" w-full max-w-246 px-1 overflow-x-auto overflow-y-clip mx-auto"
    style={{
      scrollbarWidth: "none",
      msOverflowStyle: "none",
    }}
  >
    <div className="flex justify-between min-w-170 items-center gap-2 sm:gap-4 font-sanchez w-full  h-full">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => handleTabChange(tab)}
          className={`${
            activeSubnav === tab
              ? "bg-white text-accent-text"
              : "text-white hover:bg-partner hover:text-accent-orange"
          } px-4 sm:px-7.5 py-3 rounded-2xl text-base sm:text-xl hover:cursor-pointer hover:scale-105 transition-all`}
        >
          {tab}
        </button>
      ))}
    </div>
  </div>
</nav>
      {activeSubnav === "Overview" && <OverviewNew />}
      {activeSubnav === "Concept Document" && <Download />}
      {activeSubnav === "FAQs" && (
        <>
          <FaqContainer />
        </>
      )}
      {activeSubnav === "Hackathon" && (
        <>
          <Reveal>
            <TheHackathon />
          </Reveal>
          <Reveal>
            <WhyAi4Election />
          </Reveal>
          <Reveal>
            {" "}
            <TheChallenge />
          </Reveal>
          <Reveal>
            <ChallengeArea />
          </Reveal>
          <Reveal>
            <WhyParticipate />
          </Reveal>
          <Reveal>
            <Eligibility />
          </Reveal>
          <Reveal>
            <WhatMatters />
          </Reveal>
        </>
      )}
    </>
  );
}

export default SubNavContainer;
