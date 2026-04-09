import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card05: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-05.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.closing,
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
            결론
          </span>
        </div>
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 76,
            lineHeight: 1.05,
            color: "#FFFFFF",
            margin: "0 0 36px 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          가르치는
          <br />
          곳이 아니라
          <br />
          성장 파트너로
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              ...BRUTUS.typography.body,
              fontSize: 34,
              color: "rgba(245,240,232,0.85)",
              lineHeight: 1.65,
              margin: "0 0 24px 0",
            }}
          >
            부모는 여전히 불안하다.
            <br />
            그 신뢰를 얻는 학원이 살아남는다.
          </p>
          <p
            style={{
              fontFamily: BRUTUS.typography.headline.fontFamily,
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: BRUTUS.colors.accent,
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            학원의 정체성을 다시 써라.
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
        5 / 5
      </div>
    </AbsoluteFill>
  );
};
