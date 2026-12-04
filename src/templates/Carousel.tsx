import React from 'react';
import {useCurrentFrame} from 'remotion';
import {z} from 'zod';
import {colors, layout} from '../brand/tokens';
import {fonts} from '../brand/fonts';
import {Frame, GoldPill, Label, Photo, Wordmark} from '../brand/components';
import {photoRef, text} from '../strict';

// Carousel (1080×1350 per slide). One frame = one slide, so rendering the
// composition as an image sequence gives you slide-01.png, slide-02.png, …
const questionSlide = z.object({
  type: z.literal('question'),
  label: text(40),
  question: text(120),
  hint: text(120),
});
const optionsSlide = z.object({
  type: z.literal('options'),
  label: text(40),
  options: z.array(text(30)).min(2).max(4),
  footer: text(80),
});
const answerSlide = z.object({
  type: z.literal('answer'),
  label: text(40),
  answer: text(20), // shown huge in gold, keep it short ("1957", "Ghana")
  explanation: text(220),
  cta: text(50),
});
// Generic slide for news explainers and "5 facts" posts
const textSlide = z.object({
  type: z.literal('text'),
  label: text(40),
  title: text(90),
  body: text(300),
  photo: photoRef,
});

export const carouselSchema = z
  .object({
    slides: z.array(z.discriminatedUnion('type', [questionSlide, optionsSlide, answerSlide, textSlide])).min(1).max(20),
  })
  .superRefine(({slides}, ctx) => {
    // An answer slide must name one of the options shown on the nearest options slide before it
    slides.forEach((slide, i) => {
      if (slide.type !== 'answer') return;
      const options = slides
        .slice(0, i)
        .reverse()
        .find((s) => s.type === 'options');
      if (options && options.type === 'options' && !options.options.includes(slide.answer)) {
        ctx.addIssue({
          code: 'custom',
          path: ['slides', i, 'answer'],
          message: `must match one of the options before it (${options.options.join(', ')})`,
        });
      }
    });
  });

export type CarouselProps = z.infer<typeof carouselSchema>;
type Slide = CarouselProps['slides'][number];

const pad = layout.pad;

const Header: React.FC<{label: string; index: number; total: number}> = ({label, index, total}) => (
  <div style={{padding: `56px ${pad}px 0`, display: 'flex', justifyContent: 'space-between'}}>
    <Label>{label}</Label>
    <Label color={colors.muted}>
      {index + 1} / {total}
    </Label>
  </div>
);

const NextArrow: React.FC = () => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: 40,
      background: colors.gold,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <svg viewBox="0 0 24 24" width={36} height={36} fill="none" stroke={colors.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </div>
);

const SlideBody: React.FC<{slide: Slide; isLast: boolean}> = ({slide, isLast}) => {
  const middle: React.CSSProperties = {padding: `0 ${pad}px`, margin: 'auto 0', display: 'flex', flexDirection: 'column'};
  const footer: React.CSSProperties = {
    padding: `0 ${pad}px 48px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  switch (slide.type) {
    case 'question':
      return (
        <>
          <div style={{...middle, gap: 36}}>
            <div style={{width: 96, height: 6, background: colors.gold}} />
            <h2 style={{margin: 0, fontFamily: fonts.serif, fontWeight: 700, fontSize: 88, lineHeight: 1.08, letterSpacing: -2, color: colors.white}}>
              {slide.question}
            </h2>
            <p style={{margin: 0, fontFamily: fonts.sans, fontSize: 32, color: colors.body}}>{slide.hint}</p>
          </div>
          <div style={footer}>
            <Wordmark />
            {!isLast && <NextArrow />}
          </div>
        </>
      );

    case 'options':
      return (
        <>
          <div style={{...middle, gap: 24}}>
            {slide.options.map((option, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 32,
                  padding: '28px 36px',
                  border: `2px solid ${colors.divider}`,
                  borderRadius: 999,
                  background: colors.surface,
                }}
              >
                <span
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    border: `3px solid ${colors.gold}`,
                    color: colors.gold,
                    fontFamily: fonts.sans,
                    fontWeight: 700,
                    fontSize: 28,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span style={{fontFamily: fonts.sans, fontWeight: 600, fontSize: 44, color: colors.white}}>{option}</span>
              </div>
            ))}
          </div>
          <div style={footer}>
            <span style={{fontFamily: fonts.sans, fontSize: 28, color: colors.muted}}>{slide.footer}</span>
          </div>
        </>
      );

    case 'answer':
      return (
        <>
          <div style={{...middle, gap: 28}}>
            <div style={{fontFamily: fonts.serif, fontWeight: 800, fontSize: slide.answer.length > 6 ? 150 : 240, lineHeight: 0.9, letterSpacing: -6, color: colors.gold}}>
              {slide.answer}
            </div>
            <p style={{margin: 0, fontFamily: fonts.sans, fontSize: 38, lineHeight: 1.4, color: colors.white}}>{slide.explanation}</p>
          </div>
          <div style={{...footer, flexDirection: 'column', alignItems: 'flex-start', gap: 28}}>
            <GoldPill>{slide.cta}</GoldPill>
            <Wordmark />
          </div>
        </>
      );

    case 'text':
      return (
        <>
          <div style={{...middle, gap: 32}}>
            {slide.photo !== '' && <Photo src={slide.photo} style={{height: 460}} />}
            <h2 style={{margin: 0, fontFamily: fonts.serif, fontWeight: 700, fontSize: 64, lineHeight: 1.1, letterSpacing: -1, color: colors.white}}>
              {slide.title}
            </h2>
            <p style={{margin: 0, fontFamily: fonts.sans, fontSize: 32, lineHeight: 1.45, color: colors.body}}>{slide.body}</p>
          </div>
          <div style={footer}>
            <Wordmark />
            {!isLast && <NextArrow />}
          </div>
        </>
      );

    default:
      return null;
  }
};

export const Carousel: React.FC<CarouselProps> = ({slides}) => {
  const frame = useCurrentFrame();
  const index = Math.min(frame, slides.length - 1);
  const slide = slides[index];

  return (
    <Frame>
      <Header label={slide.label} index={index} total={slides.length} />
      <SlideBody slide={slide} isLast={index === slides.length - 1} />
    </Frame>
  );
};
