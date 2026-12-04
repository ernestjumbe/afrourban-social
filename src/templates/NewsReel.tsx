import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { colors } from "../brand/tokens";
import { fonts } from "../brand/fonts";
import { Label, Photo, Wordmark } from "../brand/components";
import { AnimatedCta, Background, Progress, Safe, useEnter } from "./Reel";
import { musicRef, photoRef, text } from "../strict";

// News reel (1080×1920, 30 fps): hook → one beat per key fact → outro with source and CTA.
// Same background, safe zones and motion as the quiz Reel, so both read as one series.
export const newsReelSchema = z
  .object({
    category: text(16), // terracotta label, e.g. "News" (shares a row with kicker)
    kicker: text(32), // muted label, e.g. "Diaspora · 4 Dec 2026"
    hook: text(100), // the most striking fact or number, under ~12 words
    beats: z
      .array(
        z.object({
          title: text(70),
          body: text(200),
          photo: photoRef, // "photos/x.jpg" in public/ or an https URL; "" for none
        }),
      )
      .min(1)
      .max(6),
    source: text(80), // e.g. "Source: BBC Africa, Reuters"
    outro: text(80), // closing line, e.g. a question that invites comments
    cta: text(40), // gold pill, e.g. "Follow Afrourban for more"
    hookSeconds: z.number().min(2).max(6),
    secondsPerBeat: z.number().min(3).max(10),
    music: musicRef, // "audio/beat.mp3" in public/, an https URL, or "" for none
  })
  // YouTube Shorts and most Reels placements cap at 60 s: hook + beats + 4 s outro
  .refine((p) => p.hookSeconds + p.beats.length * p.secondsPerBeat + 4 <= 60, {
    message:
      "video would run over 60 seconds: use fewer beats or shorter timings",
    path: ["beats"],
  });

export type NewsReelProps = z.infer<typeof newsReelSchema>;

const FPS = 30;
const OUTRO = 4 * FPS;

// Used by Root.tsx to size the video from the data
export const newsReelDuration = (p: NewsReelProps) =>
  Math.round(p.hookSeconds * FPS) +
  p.beats.length * Math.round(p.secondsPerBeat * FPS) +
  OUTRO;

const Hook: React.FC<
  Pick<NewsReelProps, "category" | "kicker" | "hook" | "source"> & {
    total: number;
  }
> = ({ category, kicker, hook, source, total }) => {
  const a = useEnter(0);
  const b = useEnter(6);
  const c = useEnter(14);
  // Long hooks step down in size instead of overflowing
  const size = hook.length > 90 ? 80 : hook.length > 60 ? 92 : 108;
  return (
    <Safe>
      <div style={a}>
        <Progress total={total} current={-1} />
      </div>
      <div style={{ ...a, display: "flex", gap: 16 }}>
        <Label size={24}>{category}</Label>
        <Label size={24} color={colors.muted}>
          · {kicker}
        </Label>
      </div>
      <div style={{ ...b, width: 96, height: 6, background: colors.gold }} />
      <h1
        style={{
          ...b,
          margin: 0,
          fontFamily: fonts.serif,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.05,
          letterSpacing: -2,
          color: colors.white,
        }}
      >
        {hook}
      </h1>
      <span
        style={{
          ...c,
          fontFamily: fonts.sans,
          fontWeight: 500,
          fontSize: 28,
          color: colors.muted,
        }}
      >
        {source}
      </span>
    </Safe>
  );
};

const Beat: React.FC<{
  beat: NewsReelProps["beats"][number];
  index: number;
  total: number;
}> = ({ beat, index, total }) => {
  const head = useEnter(0);
  const body = useEnter(8);
  const hasPhoto = beat.photo !== "";
  return (
    <Safe>
      <Progress total={total} current={index} />
      <div style={head}>
        <Label size={24}>{`${index + 1} / ${total}`}</Label>
      </div>
      {hasPhoto && (
        <div style={head}>
          <Photo src={beat.photo} style={{ height: 520 }} />
        </div>
      )}
      <h2
        style={{
          ...head,
          margin: 0,
          fontFamily: fonts.serif,
          fontWeight: 700,
          fontSize: hasPhoto ? 64 : 80,
          lineHeight: 1.08,
          letterSpacing: -1.5,
          color: colors.white,
        }}
      >
        {beat.title}
      </h2>
      <p
        style={{
          ...body,
          margin: 0,
          fontFamily: fonts.sans,
          fontSize: 38,
          lineHeight: 1.4,
          color: colors.body,
        }}
      >
        {beat.body}
      </p>
    </Safe>
  );
};

const Outro: React.FC<{ outro: string; cta: string; source: string }> = ({
  outro,
  cta,
  source,
}) => {
  const a = useEnter(0);
  const b = useEnter(8);
  return (
    <Safe justify="center">
      <h2
        style={{
          ...a,
          margin: 0,
          fontFamily: fonts.serif,
          fontWeight: 700,
          fontSize: 84,
          lineHeight: 1.08,
          letterSpacing: -2,
          color: colors.white,
        }}
      >
        {outro}
      </h2>
      <AnimatedCta delay={8}>{cta}</AnimatedCta>
      <span
        style={{
          ...b,
          fontFamily: fonts.sans,
          fontWeight: 500,
          fontSize: 28,
          color: colors.muted,
        }}
      >
        {source}
      </span>
      <div style={b}>
        <Wordmark size={32} />
      </div>
    </Safe>
  );
};

export const NewsReel: React.FC<NewsReelProps> = (props) => {
  const { fps } = useVideoConfig();
  const hook = Math.round(props.hookSeconds * fps);
  const beat = Math.round(props.secondsPerBeat * fps);
  const total = props.beats.length;

  return (
    <AbsoluteFill>
      <Background />
      {props.music !== "" && (
        <Audio
          src={
            props.music.startsWith("http")
              ? props.music
              : staticFile(props.music)
          }
          volume={0.6}
        />
      )}
      <Sequence durationInFrames={hook}>
        <Hook
          category={props.category}
          kicker={props.kicker}
          hook={props.hook}
          source={props.source}
          total={total}
        />
      </Sequence>
      {props.beats.map((b, i) => (
        <Sequence key={i} from={hook + i * beat} durationInFrames={beat}>
          <Beat beat={b} index={i} total={total} />
        </Sequence>
      ))}
      <Sequence from={hook + total * beat} durationInFrames={OUTRO}>
        <Outro outro={props.outro} cta={props.cta} source={props.source} />
      </Sequence>
    </AbsoluteFill>
  );
};
