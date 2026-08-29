import "./index.css";
import { Composition } from "remotion";
import { SQILaunchVideo } from "./SQILaunchVideo";
import {
  HookScene,
  SolutionScene,
  FeaturesScene,
  DataScene,
  CityScene,
  CTAScene,
} from "./scenes";

const FPS = 30;
const TRANSITION_FRAMES = 15;

// Scene durations
const HOOK_DURATION = 4 * FPS;
const SOLUTION_DURATION = 3.5 * FPS;
const FEATURES_DURATION = 4 * FPS;
const DATA_DURATION = 5 * FPS;
const CITY_DURATION = 4 * FPS;
const CTA_DURATION = 3.5 * FPS;

// Total: sum of scenes minus transitions
const TOTAL_DURATION =
  HOOK_DURATION +
  SOLUTION_DURATION +
  FEATURES_DURATION +
  DATA_DURATION +
  CITY_DURATION +
  CTA_DURATION -
  5 * TRANSITION_FRAMES;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Individual scenes for editing */}
        <Composition
          id="Hook"
          component={HookScene}
          durationInFrames={HOOK_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="Solution"
          component={SolutionScene}
          durationInFrames={SOLUTION_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="Features"
          component={FeaturesScene}
          durationInFrames={FEATURES_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="Data"
          component={DataScene}
          durationInFrames={DATA_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="Cities"
          component={CityScene}
          durationInFrames={CITY_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="CTA"
          component={CTAScene}
          durationInFrames={CTA_DURATION}
          fps={FPS}
          width={1920}
          height={1080}
        />

      {/* Full composition */}
      <Composition
        id="SQILaunchVideo"
        component={SQILaunchVideo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
