// Afrourban brand tokens — from Brand Kit v2 / Design 4.
// Everything visual in the templates reads from here, so a brand change is one edit.

export const colors = {
  night: '#0E0E0E', // canvas
  surface: '#161616', // cards
  gold: '#D4A017', // action, trims, featured
  terracotta: '#C65D3E', // category labels
  terracottaDark: '#A14B2F',
  white: '#FFFFFF',
  ink: '#1A1A1A', // text on gold
  body: 'rgba(255,255,255,0.72)',
  muted: 'rgba(255,255,255,0.55)', // never below 50% (contrast)
  divider: 'rgba(255,255,255,0.12)',
};

// Instagram canvas sizes (px)
export const formats = {
  portrait: {width: 1080, height: 1350}, // single + carousel (4:5)
  vertical: {width: 1080, height: 1920}, // reel + story (9:16)
};

// Layout constants at 1080 px width
export const layout = {
  trim: 12, // gold chevron strip height
  pad: 64, // outer padding
  radius: 16, // image cards
  // Reels: keep text out of these zones (Instagram UI covers them)
  reelSafeTop: 220,
  reelSafeBottom: 420,
};

// Background textures, as CSS so they render identically in Studio and on export
export const textures = {
  diamond: {
    backgroundColor: colors.night,
    backgroundImage:
      'linear-gradient(45deg, rgba(255,255,255,.035) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.035) 75%),' +
      'linear-gradient(-45deg, rgba(255,255,255,.035) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.035) 75%)',
    backgroundSize: '80px 80px',
  },
  chevron: {
    backgroundColor: colors.gold,
    backgroundImage:
      'linear-gradient(135deg, rgba(0,0,0,.25) 25%, transparent 25%),' +
      'linear-gradient(225deg, rgba(0,0,0,.25) 25%, transparent 25%)',
    backgroundSize: '24px 24px',
    backgroundPosition: '-12px 0, -12px 0',
  },
  photoPlaceholder: {
    backgroundColor: colors.surface,
    backgroundImage:
      'repeating-linear-gradient(45deg, rgba(255,255,255,.04) 0 4px, transparent 4px 28px)',
  },
} as const;
