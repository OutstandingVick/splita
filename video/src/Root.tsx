import { Composition } from "remotion";
import { SplitaPitch } from "./Pitch";
import { FPS, TOTAL_FRAMES } from "./timing";

export const RemotionRoot: React.FC = () => (
  <Composition id="SplitaPitch" component={SplitaPitch} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
);
