import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {colors, layout, textures} from '../brand/tokens';
import {fonts} from '../brand/fonts';
import {GoldPill, Label, Symbol, Trim, Wordmark} from '../brand/components';
import {musicRef, text} from '../strict';

// Reel / Story (1080×1920, 30 fps): intro → each question with a countdown → answer → outro CTA
export const reelSchema = z
  .object({
    kicker: text(30), // "60-second quiz"
    title: text(60), // "How well do you know Africa?"
    subtitle: text(80), // "5 questions · Independence days"
    questions: z
      .array(
        z
          .object({
            question: text(120),
            options: z.array(text(30)).min(2).max(4),
            answerIndex: z.number().int().min(0).max(3),
            fact: text(160), // shown under the answer
          })
          .refine((q) => q.answerIndex < q.options.length, {
            message: 'must point to one of the options (0-based)',
            path: ['answerIndex'],
          }),
      )
      .min(1)
      .max(10),
    outro: text(60), // closing line, e.g. "How many did you get?"
    cta: text(40),
    secondsPerQuestion: z.number().min(2).max(15),
    revealSeconds: z.number().min(1).max(8),
    music: musicRef, // "audio/beat.mp3" in public/, an https URL, or "" for none
  })
  // YouTube Shorts and most Reels placements cap at 60 s: 3 s intro + questions + 4 s outro
  .refine((p) => 3 + p.questions.length * (p.secondsPerQuestion + p.revealSeconds) + 4 <= 60, {
    message: 'video would run over 60 seconds: use fewer questions or shorter timings',
    path: ['questions'],
  });

export type ReelProps = z.infer<typeof reelSchema>;

const FPS = 30;
const INTRO = 3 * FPS;
const OUTRO = 4 * FPS;

// Used by Root.tsx to size the video from the data
export const reelDuration = (p: ReelProps) =>
  INTRO + p.questions.length * Math.round((p.secondsPerQuestion + p.revealSeconds) * FPS) + OUTRO;

// Restrained motion: fade + small rise, no bounce
export const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return {opacity: t, transform: `translateY(${(1 - t) * 24}px)`};
};

const side = layout.pad;

export const Background: React.FC = () => (
  <AbsoluteFill style={{...textures.diamond}}>
    <Symbol size={760} color={colors.white} style={{position: 'absolute', right: -180, top: 260, opacity: 0.07}} />
    <div style={{position: 'absolute', top: 0, left: 0, right: 0}}>
      <Trim />
    </div>
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0}}>
      <Trim />
    </div>
  </AbsoluteFill>
);

// Text area that respects Instagram's top and bottom UI
export const Safe: React.FC<{children: React.ReactNode; justify?: React.CSSProperties['justifyContent']}> = ({children, justify = 'flex-start'}) => (
  <AbsoluteFill
    style={{
      padding: `${layout.reelSafeTop}px ${side}px ${layout.reelSafeBottom}px`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: justify,
      gap: 32,
    }}
  >
    {children}
  </AbsoluteFill>
);

export const Progress: React.FC<{total: number; current: number}> = ({total, current}) => (
  <div style={{display: 'flex', gap: 12}}>
    {Array.from({length: total}).map((_, i) => (
      <div key={i} style={{flex: 1, height: 8, borderRadius: 4, background: i <= current ? colors.gold : 'rgba(255,255,255,.15)'}} />
    ))}
  </div>
);

const Intro: React.FC<Pick<ReelProps, 'kicker' | 'title' | 'subtitle'> & {total: number}> = ({kicker, title, subtitle, total}) => {
  const a = useEnter(0);
  const b = useEnter(6);
  const c = useEnter(12);
  return (
    <Safe>
      <div style={a}>
        <Label size={24}>{kicker}</Label>
      </div>
      <h1 style={{...b, margin: 0, fontFamily: fonts.serif, fontWeight: 700, fontSize: 104, lineHeight: 1.05, letterSpacing: -2, color: colors.white}}>
        {title}
      </h1>
      <p style={{...c, margin: 0, fontFamily: fonts.sans, fontSize: 36, color: colors.body}}>{subtitle}</p>
      <div style={c}>
        <Progress total={total} current={-1} />
      </div>
    </Safe>
  );
};

const QuestionCard: React.FC<{
  q: ReelProps['questions'][number];
  index: number;
  total: number;
  askFrames: number;
}> = ({q, index, total, askFrames}) => {
  const frame = useCurrentFrame();
  const revealed = frame >= askFrames;
  const remaining = Math.max(0, Math.ceil((askFrames - frame) / FPS));
  const timer = interpolate(frame, [0, askFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const head = useEnter(0);
  const fact = useEnter(askFrames + 6);

  return (
    <Safe>
      <Progress total={total} current={index} />
      <div style={{...head, display: 'flex', justifyContent: 'space-between'}}>
        <Label size={24}>Question {index + 1}</Label>
        <Label size={24} color={revealed ? colors.gold : colors.muted}>
          {revealed ? 'Answer' : `0:${String(remaining).padStart(2, '0')}`}
        </Label>
      </div>
      <h2 style={{...head, margin: 0, fontFamily: fonts.serif, fontWeight: 700, fontSize: 72, lineHeight: 1.1, letterSpacing: -1.5, color: colors.white}}>
        {q.question}
      </h2>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        {q.options.map((option, i) => {
          const correct = i === q.answerIndex;
          const enter = interpolate(frame - 6 - i * 4, [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
          const dim = revealed && !correct;
          return (
            <div
              key={i}
              style={{
                opacity: enter * (dim ? 0.35 : 1),
                transform: `translateY(${(1 - enter) * 24}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                padding: '24px 32px',
                borderRadius: 999,
                border: `2px solid ${revealed && correct ? colors.gold : colors.divider}`,
                background: revealed && correct ? colors.gold : colors.surface,
              }}
            >
              <span style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: revealed && correct ? colors.ink : colors.gold}}>
                {String.fromCharCode(65 + i)}
              </span>
              <span style={{fontFamily: fonts.sans, fontWeight: 600, fontSize: 42, color: revealed && correct ? colors.ink : colors.white}}>{option}</span>
            </div>
          );
        })}
      </div>
      {!revealed && (
        <div style={{height: 8, borderRadius: 4, background: 'rgba(255,255,255,.15)', overflow: 'hidden'}}>
          <div style={{width: `${timer * 100}%`, height: '100%', background: colors.gold}} />
        </div>
      )}
      {revealed && <p style={{...fact, margin: 0, fontFamily: fonts.sans, fontSize: 34, lineHeight: 1.4, color: colors.white}}>{q.fact}</p>}
    </Safe>
  );
};

// CTA button: eases in, then a soft pulse, an expanding ring and a light sweep draw the eye
export const AnimatedCta: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 0}) => {
  const frame = useCurrentFrame() - delay;
  const enter = interpolate(frame, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const loop = Math.max(0, frame - 14);
  const pulse = 1 + 0.03 * Math.sin((loop / 36) * Math.PI * 2) * Math.min(1, loop / 12);
  const ring = (loop % 45) / 45;
  const sweep = interpolate(loop % 75, [0, 30], [-60, 160], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <div style={{position: 'relative', alignSelf: 'flex-start', opacity: enter, transform: `translateY(${(1 - enter) * 24}px) scale(${(0.94 + 0.06 * enter) * pulse})`}}>
      {loop > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 999,
            border: `3px solid ${colors.gold}`,
            opacity: (1 - ring) * 0.6,
            transform: `scale(${1 + ring * 0.18})`,
          }}
        />
      )}
      <div style={{position: 'relative', overflow: 'hidden', borderRadius: 999}}>
        <GoldPill size={36}>{children}</GoldPill>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '30%',
            left: `${sweep}%`,
            transform: 'skewX(-20deg)',
            background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.45), rgba(255,255,255,0))',
          }}
        />
      </div>
    </div>
  );
};

const Outro: React.FC<{outro: string; cta: string}> = ({outro, cta}) => {
  const a = useEnter(0);
  const b = useEnter(8);
  return (
    <Safe justify="center">
      <h2 style={{...a, margin: 0, fontFamily: fonts.serif, fontWeight: 700, fontSize: 92, lineHeight: 1.05, letterSpacing: -2, color: colors.white}}>
        {outro}
      </h2>
      <AnimatedCta delay={8}>{cta}</AnimatedCta>
      <div style={b}>
        <Wordmark size={32} />
      </div>
    </Safe>
  );
};

export const Reel: React.FC<ReelProps> = (props) => {
  const {fps} = useVideoConfig();
  const ask = Math.round(props.secondsPerQuestion * fps);
  const block = ask + Math.round(props.revealSeconds * fps);
  const total = props.questions.length;

  return (
    <AbsoluteFill>
      <Background />
      {props.music !== '' && <Audio src={props.music.startsWith('http') ? props.music : staticFile(props.music)} volume={0.6} />}
      <Sequence durationInFrames={INTRO}>
        <Intro kicker={props.kicker} title={props.title} subtitle={props.subtitle} total={total} />
      </Sequence>
      {props.questions.map((q, i) => (
        <Sequence key={i} from={INTRO + i * block} durationInFrames={block}>
          <QuestionCard q={q} index={i} total={total} askFrames={ask} />
        </Sequence>
      ))}
      <Sequence from={INTRO + total * block} durationInFrames={OUTRO}>
        <Outro outro={props.outro} cta={props.cta} />
      </Sequence>
    </AbsoluteFill>
  );
};
