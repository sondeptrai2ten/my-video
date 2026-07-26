import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { Phan1 } from "./Phan1";
import { Phan2 } from "./Phan2";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Phan1"
        component={Phan1}
        durationInFrames={3660}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Phan2"
        component={Phan2}
        durationInFrames={3540}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
