// Brand fonts (both SIL OFL, loaded from Google Fonts by Remotion).
// Remotion waits for these to finish loading before it renders a frame.
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadSourceSans} from '@remotion/google-fonts/SourceSans3';

const playfair = loadPlayfair('normal', {
  weights: ['700', '800'],
  subsets: ['latin', 'latin-ext'],
});

const sourceSans = loadSourceSans('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
});

export const fonts = {
  serif: `${playfair.fontFamily}, Georgia, serif`,
  sans: `${sourceSans.fontFamily}, system-ui, sans-serif`,
};
