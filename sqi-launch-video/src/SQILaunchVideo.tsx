import React from "react";
import {
  staticFile,
  interpolate,
  AbsoluteFill,
} from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { HookScene } from "./scenes/HookScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { DataScene } from "./scenes/DataScene";
import { CityScene } from "./scenes/CityScene";
import { CTAScene } from "./scenes/CTAScene";

const FPS = 30;
const TRANSITION_FRAMES = 15;

// Scene durations in frames
const HOOK_DURATION = 4 * FPS;       // 4s - hook
const SOLUTION_DURATION = 3.5 * FPS; // 3.5s - solution reveal
const FEATURES_DURATION = 4 * FPS;   // 4s - dimension bars
const DATA_DURATION = 5 * FPS;       // 5s - rating vs SQI
const CITY_DURATION = 4 * FPS;       // 4s - multi-city
const CTA_DURATION = 3.5 * FPS;      // 3.5s - CTA

export const SQILaunchVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090B09" }}>
      {/* Voiceover audio track */}
      <Audio src={staticFile("voiceover/full-narration/full-narration.mp3")} volume={1} />

      {/* Background music - subtle ambient */}
      <Audio
        src={staticFile("music/ambient-bg.mp3")}
        volume={(f) => {
          // Fade in over 1s, maintain at 0.15, fade out over last 2s
          const fadeIn = interpolate(f, [0, FPS], [0, 0.15], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const totalFrames =
            HOOK_DURATION +
            SOLUTION_DURATION +
            FEATURES_DURATION +
            DATA_DURATION +
            CITY_DURATION +
            CTA_DURATION -
            5 * TRANSITION_FRAMES;
          const fadeOut = interpolate(
            f,
            [totalFrames - 2 * FPS, totalFrames],
            [0.15, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return Math.min(fadeIn, fadeOut);
        }}
        loop
      />

      <TransitionSeries>
        {/* Scene 1: Hook - The problem with ratings */}
        <TransitionSeries.Sequence
          durationInFrames={HOOK_DURATION}
          name="Hook"
        >
          <HookScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 2: Solution - Introducing SQI */}
        <TransitionSeries.Sequence
          durationInFrames={SOLUTION_DURATION}
          name="Solution"
        >
          <SolutionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 3: Features - 8 Dimension Breakdown */}
        <TransitionSeries.Sequence
          durationInFrames={FEATURES_DURATION}
          name="Features"
        >
          <FeaturesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 4: Data - Real business comparison */}
        <TransitionSeries.Sequence
          durationInFrames={DATA_DURATION}
          name="Data"
        >
          <DataScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 5: Multi-city expansion */}
        <TransitionSeries.Sequence
          durationInFrames={CITY_DURATION}
          name="Cities"
        >
          <CityScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 6: CTA */}
        <TransitionSeries.Sequence durationInFrames={CTA_DURATION} name="CTA">
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
