import {useEffect} from 'react';
import {staticFile, useDelayRender} from 'remotion';

export const outfit = 'Outfit, sans-serif';
let fontLoad: Promise<void> | undefined;

function loadOutfit() {
  fontLoad ??= Promise.all([
    new FontFace('Outfit', `url(${staticFile('Outfit-Medium.ttf')})`, {weight: '500'}),
    new FontFace('Outfit', `url(${staticFile('Outfit-ExtraBold.ttf')})`, {weight: '800'}),
  ].map(async (face) => {
    document.fonts.add(await face.load());
  })).then(() => undefined);
  return fontLoad;
}

export function useOutfit() {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('Memuat font Outfit');
    loadOutfit().then(() => continueRender(handle), cancelRender);
  }, [delayRender, continueRender, cancelRender]);
}
