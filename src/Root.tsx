import { Composition } from "remotion";
import { SortingVisualization } from "./SortingVisualization";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NumberDisplay"
        component={SortingVisualization}
        durationInFrames={18000}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          totalNumbers: 600,
          maxValue: 10000,
        }}
      />
    </>
  );
};