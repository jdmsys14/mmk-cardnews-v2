import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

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
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 7], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [40, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-02.png")}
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
            위협 01·02·03
          </span>
        </div>
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 84,
            lineHeight: 1.05,
            color: "#FFFFFF",
            margin: "0 0 36px 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          3가지
          <br />
          파도가
          <br />
          몰려온다
        </h2>
        <div
          style={{
            opacity: bodyOpacity,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {[
            { num: "①", label: "학령인구 급감", desc: "출산율 세계 최저 — 학생이 사라진다" },
            { num: "②", label: "AI 에듀테크 급성장", desc: "에듀테크 시장 2030년 104억 달러 전망" },
            { num: "③", label: "늘봄학교·AI 교과서", desc: "공교육이 방과후를 직접 흡수한다" },
          ].map(({ num, label, desc }) => (
            <div key={num} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <span
                style={{
                  fontFamily: BRUTUS.typography.headline.fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: BRUTUS.colors.accent,
                  lineHeight: 1.35,
                  flexShrink: 0,
                  minWidth: 36,
                }}
              >
                {num}
              </span>
              <div>
                <span
                  style={{
                    fontFamily: BRUTUS.typography.headline.fontFamily,
                    fontWeight: 900,
                    fontSize: 34,
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                    display: "block",
                    lineHeight: 1.2,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    ...BRUTUS.typography.body,
                    fontSize: 30,
                    color: "rgba(245,240,232,0.7)",
                    display: "block",
                    lineHeight: 1.4,
                  }}
                >
                  {desc}
                </span>
              </div>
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
        2 / 5
      </div>
    </AbsoluteFill>
  );
};
