import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card04: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const ITEM_IN = 30;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item1Opacity = interpolate(frame, [ITEM_IN, ITEM_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const item2Opacity = interpolate(frame, [ITEM_IN + 8, ITEM_IN + 18], [0, 1], { extrapolateRight: "clamp" });
  const item3Opacity = interpolate(frame, [ITEM_IN + 16, ITEM_IN + 26], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Top image — 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-04.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        {/* Tag on image */}
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 72,
            fontSize: 32,
            fontWeight: 500,
            letterSpacing: 6,
            color: "#D62B2B",
            fontFamily: "'Barlow Condensed', sans-serif",
            textTransform: "uppercase" as const,
            opacity: tagOpacity,
          }}
        >
          전략
        </div>
      </div>

      {/* Bottom text — 45% on warm paper */}
      <div
        style={{
          width: "100%",
          height: "45%",
          padding: "48px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#F5F0E8",
          position: "relative",
        }}
      >
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.1,
            color: "#1A1A1A",
            textTransform: "uppercase" as const,
            letterSpacing: "-0.03em",
            opacity: titleOpacity,
            marginBottom: 28,
          }}
        >
          살아남는 학원의
          <br />
          3가지 조건
        </h2>

        {/* Strategy list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              opacity: item1Opacity,
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color: "#D62B2B",
                lineHeight: 1.2,
                minWidth: 32,
              }}
            >
              01
            </span>
            <div>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#1A1A1A",
                  lineHeight: 1.3,
                }}
              >
                전문화
              </span>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 30,
                  fontWeight: 400,
                  color: "rgba(26,26,26,0.6)",
                  marginLeft: 12,
                  lineHeight: 1.3,
                }}
              >
                코딩·STEM·국제시험 틈새
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              opacity: item2Opacity,
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color: "#D62B2B",
                lineHeight: 1.2,
                minWidth: 32,
              }}
            >
              02
            </span>
            <div>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#1A1A1A",
                  lineHeight: 1.3,
                }}
              >
                기술
              </span>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 30,
                  fontWeight: 400,
                  color: "rgba(26,26,26,0.6)",
                  marginLeft: 12,
                  lineHeight: 1.3,
                }}
              >
                AI·VR 도입으로 차별화
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              opacity: item3Opacity,
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color: "#D62B2B",
                lineHeight: 1.2,
                minWidth: 32,
              }}
            >
              03
            </span>
            <div>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#1A1A1A",
                  lineHeight: 1.3,
                }}
              >
                프리미엄
              </span>
              <span
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 30,
                  fontWeight: 400,
                  color: "rgba(26,26,26,0.6)",
                  marginLeft: 12,
                  lineHeight: 1.3,
                }}
              >
                고부가 서비스로 소수 집중
              </span>
            </div>
          </div>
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
            color: "rgba(0,0,0,0.3)",
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          4 / 5
        </div>
      </div>
    </AbsoluteFill>
  );
};
