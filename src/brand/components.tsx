import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors, layout, textures} from './tokens';
import {fonts} from './fonts';

// Gold strip with black chevrons, used top and bottom of every frame
export const Trim: React.FC = () => (
  <div style={{height: layout.trim, flexShrink: 0, ...textures.chevron}} />
);

// The A-shard symbol (from afrourban-icon.svg)
export const Symbol: React.FC<{size?: number; color?: string; style?: React.CSSProperties}> = ({
  size = 44,
  color = colors.gold,
  style,
}) => (
  <svg viewBox="0 0 512 512" width={size} height={size} style={style} aria-hidden>
    <path
      fill={color}
      d="M294.86,504.06l-109.97-258.09-89.77,30.42L52.99,125.96,294.86,8.08s96.5,188.52,107.73,186.28,65.08-22.44,65.08-22.44l-172.81,332.16Z"
    />
    <polygon fill={color} points="171.42 276.39 240.18 478.22 44.58 478.22 171.42 276.39" />
  </svg>
);

// AFRO(700)URBAN(400) wordmark in Source Sans 3
export const Wordmark: React.FC<{size?: number; color?: string}> = ({size = 26, color = colors.white}) => (
  <span style={{fontFamily: fonts.sans, fontSize: size, letterSpacing: size * 0.19, color}}>
    <b style={{fontWeight: 700}}>AFRO</b>URBAN
  </span>
);

export const Lockup: React.FC<{size?: number}> = ({size = 26}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.6}}>
    <Symbol size={size * 1.7} />
    <Wordmark size={size} />
  </div>
);

// Small uppercase tracked label
export const Label: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({
  children,
  color = colors.terracotta,
  size = 22,
}) => (
  <span
    style={{
      fontFamily: fonts.sans,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: size * 0.18,
      textTransform: 'uppercase',
      color,
    }}
  >
    {children}
  </span>
);

// Gold pill (primary action)
export const GoldPill: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 30}) => (
  <div
    style={{
      alignSelf: 'flex-start',
      padding: `${size * 0.93}px ${size * 1.6}px`,
      borderRadius: 999,
      background: colors.gold,
      color: colors.ink,
      fontFamily: fonts.sans,
      fontWeight: 700,
      fontSize: size,
    }}
  >
    {children}
  </div>
);

// Dark textured canvas with trims top and bottom; children fill the middle
export const Frame: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{...textures.diamond, display: 'flex', flexDirection: 'column'}}>
    <Trim />
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0}}>{children}</div>
    <Trim />
  </AbsoluteFill>
);

// Photo from public/ (e.g. "photos/news.jpg") or a full https URL; placeholder when empty
export const Photo: React.FC<{src?: string; style?: React.CSSProperties}> = ({src, style}) => {
  const base: React.CSSProperties = {
    borderRadius: layout.radius,
    border: `1px solid ${colors.divider}`,
    overflow: 'hidden',
    ...style,
  };
  if (!src) {
    return (
      <div style={{...base, ...textures.photoPlaceholder, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Label color={colors.muted}>Add a photo</Label>
      </div>
    );
  }
  const url = src.startsWith('http') ? src : staticFile(src);
  return (
    <div style={base}>
      <Img src={url} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );
};
