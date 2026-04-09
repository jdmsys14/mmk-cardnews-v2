import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-03.png")}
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
            시장 분석
          </span>
        </div>
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 96,
            lineHeight: 1.0,
            color: "#FFFFFF",
            margin: "0 0 36px 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          비싸거나
          <br />
          망하거나
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              ...BRUTUS.typography.body,
              fontSize: 34,
              color: "rgba(245,240,232,0.85)",
              lineHeight: 1.6,
              margin: "0 0 24px 0",
            }}
          >
            사교육비 총액 29조 원 돌파.
            <br />
            그러나 중간은 사라지고 있다.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              borderLeft: `4px solid ${BRUTUS.colors.accent}`,
              paddingLeft: 24,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontWeight: 900,
                  fontSize: 30,
                  color: "rgba(245,240,232,0.6)",
                  letterSpacing: "0.05em",
                  display: "block",
                }}
              >
                고소득층 자녀
              </span>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontWeight: 900,
                  fontSize: 36,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                  display: "block",
                }}
              >
                월 67만 원
              </span>
            </div>
            <div>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontWeight: 900,
                  fontSize: 30,
                  color: "rgba(245,240,232,0.6)",
                  letterSpacing: "0.05em",
                  display: "block",
                }}
              >
                저소득층 자녀
              </span>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontWeight: 900,
                  fontSize: 36,
                  color: "rgba(245,240,232,0.55)",
                  letterSpacing: "-0.02em",
                  display: "block",
                }}
              >
                월 20만 원
              </span>
            </div>
          </div>
          <p
            style={{
              ...BRUTUS.typography.body,
              fontSize: 30,
              color: BRUTUS.colors.accent,
              lineHeight: 1.5,
              margin: "20px 0 0 0",
              fontWeight: 700,
            }}
          >
            3배 격차 — 살아남는 학원은 '프리미엄'
          </p>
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
        3 / 5
      </div>
    </AbsoluteFill>
  );
};
