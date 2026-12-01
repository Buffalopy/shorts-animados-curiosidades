import React from "react";
import { Composition, registerRoot } from "remotion";
import { Video } from "./Video";
import data from "./words.json";
const Root: React.FC = () => <Composition id="Video" component={Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil((data.dur + 0.5) * 30)} />;
registerRoot(Root);
