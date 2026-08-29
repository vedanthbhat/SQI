import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
  Sequence,
} from "remotion";

export const DataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Trishna example: 4.3★ rating but 92 SQI
  const beforeOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const afterOpacity = interpolate(
    frame,
    [1.2 * fps, 1.6 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const afterScale = interpolate(
    frame,
    [1.2 * fps, 1.6 * fps],
    [0.85, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    }
  );

  const dividerX = interpolate(frame, [1 * fps, 1.3 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SQI score counter animation
  const sqiTarget = 92;
  const sqiProgress = interpolate(
    frame,
    [1.6 * fps, 2.5 * fps],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const sqiCurrent = Math.round(sqiProgress * sqiTarget);

  // Insight text
  const insightOpacity = interpolate(
    frame,
    [3 * fps, 3.4 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B09",
        fontFamily:
          "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
      }}
    >
      {/* Two-column comparison */}
      <div
        style={{
          display: "flex",
          height: "100%",
          position: "relative",
        }}
      >
        {/* Left: Platform Rating */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            opacity: beforeOpacity,
            padding: 60,
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "#A9AAA3",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: 16,
            }}
          >
            Platform Rating
          </div>

          <div
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#A9AAA3",
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 1,
            }}
          >
            4.3
          </div>

          <div
            style={{
              fontSize: 48,
              color: "#D8893A",
              marginTop: 8,
            }}
          >
            ★★★★
          </div>

          <div
            style={{
              fontSize: 16,
              color: "#767873",
              marginTop: 16,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            5,820 reviews
          </div>

          <div
            style={{
              marginTop: 30,
              padding: "8px 16px",
              borderRadius: 6,
              backgroundColor: "#1A1D1A",
              border: "1px solid #272A26",
              fontSize: 14,
              color: "#A9AAA3",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Trishna · Fort, Mumbai
          </div>
        </div>

        {/* Center divider */}
        <div
          style={{
            width: 2,
            backgroundColor: "#272A26",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: "#59D98B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: dividerX,
              fontSize: 20,
              fontWeight: 800,
              color: "#090B09",
            }}
          >
            vs
          </div>
        </div>

        {/* Right: SQI Score */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            opacity: afterOpacity,
            transform: `scale(${afterScale})`,
            padding: 60,
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "#59D98B",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            SQI Quality Score
          </div>

          <div
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#59D98B",
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 1,
            }}
          >
            {sqiCurrent}
          </div>

          <div
            style={{
              fontSize: 28,
              color: "#F2EFE6",
              fontWeight: 700,
              marginTop: 8,
              fontFamily: "'JetBrains Mono', monospace",
              padding: "4px 12px",
              backgroundColor: "#1C201C",
              borderRadius: 6,
              border: "1px solid #272A26",
            }}
          >
            Grade A
          </div>

          {/* Divergent dimension callout */}
          <Sequence from={Math.floor(2.8 * fps)}>
            <div
              style={{
                marginTop: 30,
                padding: "12px 20px",
                borderRadius: 8,
                backgroundColor: "#121512",
                border: "1px solid #272A26",
                maxWidth: 340,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#59D98B",
                  fontWeight: 600,
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: 6,
                }}
              >
                SERVICE CONSISTENCY: 96/100
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "#A9AAA3",
                  lineHeight: 1.5,
                }}
              >
                No-frills seafood institution where culinary consistency and
                order speed are{" "}
                <span style={{ color: "#59D98B", fontWeight: 600 }}>
                  near-flawless
                </span>
                .
              </div>
            </div>
          </Sequence>
        </div>
      </div>

      {/* Bottom insight */}
      <Sequence from={Math.floor(3 * fps)}>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: insightOpacity,
          }}
        >
          <div
            style={{
              fontSize: 18,
              color: "#A9AAA3",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            A 4.3★ restaurant running at{" "}
            <span style={{ color: "#59D98B", fontWeight: 700 }}>
              92/100 service quality
            </span>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
