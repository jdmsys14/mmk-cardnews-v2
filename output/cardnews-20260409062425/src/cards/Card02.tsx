import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-02.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* BRUTUS content overlay — darker */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Top tag */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 80,
          fontSize: 32,
          fontWeight: 500,
          letterSpacing: 6,
          color: "#D62B2B",
          fontFamily: "'Barlow Condensed', sans-serif",
          textTransform: "uppercase" as const,
          opacity: tagOpacity,
        }}
      >
        위기
      </div>

      {/* Bottom text block */}
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80 }}>
        {/* Big stat number */}
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 128,
            fontWeight: 900,
            lineHeight: 1.0,
            color: "#D62B2B",
            textTransform: "uppercase" as const,
            letterSpacing: "-0.03em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 8,
          }}
        >
          -23.6%
        </div>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.1,
            color: "#FAFAFA",
            textTransform: "uppercase" as const,
            letterSpacing: "-0.03em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          2031년까지
          <br />
          학생이 사라진다
        </h2>
        <p
          style={{
            fontSize: 36,
            fontWeight: 400,
            fontFamily: "'Noto Sans KR', sans-serif",
            color: "rgba(245,240,232,0.85)",
            lineHeight: 1.55,
            opacity: bodyOpacity,
          }}
        >
          합계출산율 0.75 — 세계 최저.
          <br />
          초등학원이 직격탄을 맞는다.
        </p>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.4)",
          fontFamily: "'Noto Sans KR', sans-serif",
        }}
      >
        2 / 5
      </div>
    </AbsoluteFill>
  );
};
