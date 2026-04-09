import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 7], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [40, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.cover,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: BRUTUS.colors.accent,
            color: "#FFFFFF",
            fontSize: 28,
            fontFamily: BRUTUS.typography.headline.fontFamily,
            fontWeight: BRUTUS.typography.headline.fontWeight,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "8px 20px",
            marginBottom: 32,
            opacity: tagOpacity,
          }}
        >
          ISSUE 2026
        </div>
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 96,
            lineHeight: 1.0,
            color: "#FFFFFF",
            margin: "0 0 28px 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          학원 사업,
          <br />
          살아남을
          <br />
          수 있나?
        </h2>
        <p
          style={{
            ...BRUTUS.typography.body,
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(245,240,232,0.85)",
            lineHeight: 1.6,
            opacity: bodyOpacity,
            margin: 0,
          }}
        >
          저출산 · AI · 공교육
          <br />
          삼중 위기가 몰려온다
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.4)",
        }}
      >
        1 / 5
      </div>
    </AbsoluteFill>
  );
};
