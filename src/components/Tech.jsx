import React from "react";
import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constant";

SectionWrapper;
const Tech = () => {
  return (
    <div className="flex flx-row flex-wrap justify-center ">
      {technologies.map((technology) => (
        <div className="w-28 h-28 " key={technology.name}>
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
