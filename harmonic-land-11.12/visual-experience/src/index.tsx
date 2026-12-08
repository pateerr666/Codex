import {Composition, registerRoot} from 'remotion';
import {BandAccent, BandTransition, extraFrames, PesanKesan, SafetyEvent} from './Extras';
import {ClosingVisual, Countdown, durations, OpeningVisual, SpecialLed, YearTransition} from './Visuals';

const stage={width:3840,height:1920,fps:25} as const;
const Root=()=> <>
  <Composition {...stage} id="OpeningVisual" component={OpeningVisual} durationInFrames={durations.opening}/>
  <Composition {...stage} id="SpecialLED" component={SpecialLed} durationInFrames={durations.led}/>
  <Composition {...stage} id="NewYearCountdown" component={Countdown} durationInFrames={durations.countdown}/>
  <Composition {...stage} id="Transition2026To2027" component={YearTransition} durationInFrames={durations.transition}/>
  <Composition {...stage} id="ClosingVisual" component={ClosingVisual} durationInFrames={durations.closing}/>
  <Composition {...stage} id="SafetyEvent" component={SafetyEvent} durationInFrames={extraFrames.safety}/>
  <Composition {...stage} id="PesanKesan" component={PesanKesan} durationInFrames={extraFrames.impressions}/>
  <Composition {...stage} id="TransitionChalista" component={BandTransition} durationInFrames={extraFrames.bandTransition} defaultProps={{band:0}}/>
  <Composition {...stage} id="TransitionBFlat" component={BandTransition} durationInFrames={extraFrames.bandTransition} defaultProps={{band:1}}/>
  <Composition {...stage} id="TransitionLuzy" component={BandTransition} durationInFrames={extraFrames.bandTransition} defaultProps={{band:2}}/>
  <Composition {...stage} id="AccentChalista" component={BandAccent} durationInFrames={extraFrames.bandAccent} defaultProps={{band:0}}/>
  <Composition {...stage} id="AccentBFlat" component={BandAccent} durationInFrames={extraFrames.bandAccent} defaultProps={{band:1}}/>
  <Composition {...stage} id="AccentLuzy" component={BandAccent} durationInFrames={extraFrames.bandAccent} defaultProps={{band:2}}/>
</>;
registerRoot(Root);
