import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card04: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-04.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.content,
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
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28,
            opacity: tagOpacity,
          }}
        >
          <span
            style={{
              width: 32,
              height: 3,
              backgroundColor: BRUTUS.colors.accent,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: BRUTUS.typography.headline.fontFamily,
              fontWeight: BRUTUS.typography.headline.fontWeight,
              fontSize: 28,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(245,240,232,0.7)",
            }}
          >
            생존 전략
          </span>
        </div>
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 88,
            lineHeight: 1.0,
            color: "#FFFFFF",
            margin: "0 0 36px 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          AI와
          <br />
          싸우지
          <br />
          마라
        </h2>
        <div
          style={{
            opacity: bodyOpacity,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <p
            style={{
              ...BRUTUS.typography.body,
              fontSize: 34,
              color: "rgba(245,240,232,0.85)",
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            AI는 경쟁자가 아니다 — 도구다.
          </p>
          {[
            "데이터로 학생 개개인을 이해하라",
            "온·오프라인 하이브리드로 더 많은 학생에게",
            "성인·평생학습 시장으로 확장하라 (연 11% 성장)",
          ].map((text, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontWeight: 900,
                  fontSize: 28,
                  color: BRUTUS.colors.accent,
                  lineHeight: 1.4,
                  flexShrink: 0,
                }}
              >
                →
              </span>
              <span
                style={{
                  ...BRUTUS.typography.body,
                  fontSize: 32,
                  color: "rgba(245,240,232,0.85)",
                  lineHeight: 1.45,
                }}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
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
        4 / 5
      </div>
    </AbsoluteFill>
  );
};
