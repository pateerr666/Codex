import {Composition, registerRoot} from 'remotion';
import {Bumper} from './Bumper';

const Root = () => <Composition id="HarmonicLand1112" component={Bumper} width={3840}
  height={1920} fps={25} durationInFrames={1500} />;
registerRoot(Root);
