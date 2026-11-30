import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Badges } from "./scenes/Badges";
import { BackByHand } from "./scenes/BackByHand";
import { Chore } from "./scenes/Chore";
import { Handoff } from "./scenes/Handoff";
import { Idea } from "./scenes/Idea";
import { LogoReveal } from "./scenes/LogoReveal";
import { Meet } from "./scenes/Meet";
import { SCENES, sec, type SceneName } from "./timing";

const ORDER: Array<[SceneName, React.FC]> = [
  ["meet", Meet],
  ["chore", Chore],
  ["backByHand", BackByHand],
  ["logo", LogoReveal],
  ["idea", Idea],
  ["badges", Badges],
  ["handoff", Handoff],
];

// Part 1 of the Splita demo video: the pitch. Ends on a still frame for the cut to the screen demo.
export const SplitaPitch: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
    {/* Voiceover recorded to the scene table in README.md; 40.16s, the last 0.16s is trimmed. */}
    <Audio src={staticFile("voiceover.mp3")} />
    {ORDER.map(([name, Scene]) => (
      <Sequence key={name} name={name} from={sec(SCENES[name].start)} durationInFrames={sec(SCENES[name].duration)}>
        <Scene />
      </Sequence>
    ))}
  </AbsoluteFill>
);
