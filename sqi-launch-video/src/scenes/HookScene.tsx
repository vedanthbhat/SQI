import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
  Sequence,
} from "remotion";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Star rating animation
  const starScale = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

  const starOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "4.7" number reveal
  const numberOpacity = interpolate(frame, [0.3 * fps, 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const numberY = interpolate(frame, [0.3 * fps, 0.6 * fps], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "But wait..." text
  const butWaitOpacity = interpolate(
    frame,
    [1.5 * fps, 1.8 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const butWaitScale = interpolate(
    frame,
    [1.5 * fps, 1.8 * fps],
    [0.8, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    }
  );

  // Question mark pulse
  const questionPulse = interpolate(
    frame,
    [2.2 * fps, 2.5 * fps, 2.8 * fps],
    [1, 1.2, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B09",
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
          "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
      }}
    >
      {/* Subtle background glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(216,137,58,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Star rating visual */}
      <div
        style={{
          opacity: starOpacity,
          transform: `scale(${starScale})`,
          display: "flex",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const delay = star * 0.05 * fps;
          const s = interpolate(frame, [delay, delay + 0.2 * fps], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          });
          return (
            <span
              key={star}
              style={{
                fontSize: 64,
                transform: `scale(${s})`,
                color: star <= 4 ? "#D8893A" : "#D8893A",
                display: "inline-block",
              }}
            >
              ★
            </span>
          );
        })}
      </div>

      {/* 4.7 number */}
      <div
        style={{
          opacity: numberOpacity,
          transform: `translateY(${numberY}px)`,
          fontSize: 140,
          fontWeight: 800,
          color: "#F2EFE6",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: -4,
          lineHeight: 1,
        }}
      >
        4.7
      </div>

      {/* "But wait..." overlay */}
      <Sequence from={Math.floor(1.5 * fps)}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(9, 11, 9, 0.85)",
          }}
        >
          <div
            style={{
              opacity: butWaitOpacity,
              transform: `scale(${butWaitScale})`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: "#E36A50",
                fontFamily:
                  "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
                letterSpacing: -2,
              }}
            >
              But is it actually{" "}
              <span style={{ color: "#F2EFE6" }}>good</span>?
            </div>
            <div
              style={{
                fontSize: 28,
                color: "#A9AAA3",
                marginTop: 16,
                fontFamily:
                  "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
              }}
            >
              A star rating tells you what people{" "}
              <em>felt</em>.
              <br />
              Not what actually{" "}
              <span style={{ color: "#E36A50", fontWeight: 700 }}>
                happened
              </span>{" "}
              inside.
            </div>
          </div>

          {/* Pulsing question mark */}
          <div
            style={{
              position: "absolute",
              bottom: 80,
              right: 120,
              fontSize: 120,
              fontWeight: 800,
              color: "#E36A50",
              opacity: 0.3,
              transform: `scale(${questionPulse})`,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            ?
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
