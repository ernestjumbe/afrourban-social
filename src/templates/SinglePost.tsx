import React from 'react';
import {z} from 'zod';
import {colors, layout} from '../brand/tokens';
import {fonts} from '../brand/fonts';
import {Frame, Label, Lockup, Photo} from '../brand/components';
import {photoRef, text} from '../strict';

// Single image post (1080×1350) — news
export const singlePostSchema = z.object({
  category: text(16), // terracotta label, e.g. "News" (shares a row with kicker)
  kicker: text(36), // muted label, e.g. "Diaspora · 4 Dec 2026"
  headline: text(140),
  summary: text(200),
  source: text(50), // e.g. "Source: BBC Africa" (shares the footer with the logo)
  photo: photoRef, // "photos/x.jpg" in public/ or an https URL; "" gives the text-only layout
});

export type SinglePostProps = z.infer<typeof singlePostSchema>;

export const SinglePost: React.FC<SinglePostProps> = ({category, kicker, headline, summary, source, photo}) => {
  // No photo (e.g. news, where outlet photos can't be used): drop the photo block,
  // centre the text and set the headline larger. Long headlines step down in size.
  const hasPhoto = photo !== '';
  const headlineSize = hasPhoto
    ? headline.length > 110 ? 50 : headline.length > 80 ? 56 : 62
    : headline.length > 110 ? 68 : headline.length > 80 ? 76 : 88;

  return (
    <Frame>
      {hasPhoto && <Photo src={photo} style={{margin: '48px 48px 0', height: 580, flexShrink: 0}} />}

      <div
        style={{
          padding: `44px ${layout.pad - 8}px 0`,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          ...(hasPhoto ? {} : {margin: 'auto 0'}),
        }}
      >
        {!hasPhoto && <div style={{width: 96, height: 6, background: colors.gold}} />}
        <div style={{display: 'flex', gap: 16}}>
          <Label>{category}</Label>
          <Label color={colors.muted}>· {kicker}</Label>
        </div>
        <h1
          style={{
            margin: 0,
            fontFamily: fonts.serif,
            fontWeight: 700,
            fontSize: headlineSize,
            lineHeight: 1.12,
            letterSpacing: -1,
            color: colors.white,
          }}
        >
          {headline}
        </h1>
        <p style={{margin: 0, fontFamily: fonts.sans, fontSize: 30, lineHeight: 1.45, color: colors.body}}>{summary}</p>
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: `0 ${layout.pad - 8}px 40px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Lockup />
        <span style={{fontFamily: fonts.sans, fontWeight: 500, fontSize: 24, color: colors.muted}}>{source}</span>
      </div>
    </Frame>
  );
};
