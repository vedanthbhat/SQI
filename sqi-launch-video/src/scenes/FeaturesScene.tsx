import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
  Sequence,
} from "remotion";

const DIMENSIONS = [
  { name: "Food & Product Quality", weight: 22, color: "#59D98B" },
  { name: "Experience & Service", weight: 18, color: "#59D98B" },
  { name: "Operational Reliability", weight: 15, color: "#59D98B" },
  { name: "Service Consistency", weight: 14, color: "#59D98B" },
  { name: "Perceived Value", weight: 12, color: "#59D98B" },
  { name: "Trust & Hygiene", weight: 9, color: "#59D98B" },
  { name: "Accessibility", weight: 5, color: "#59D98B" },
  { name: "Service Recovery", weight: 5, color: "#59D98B" },
];

const DimensionBar: React.FC<{
  name: string;
  weight: number;
  score: number;
  delay: number;
}> = ({ name, weight, score, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barWidth = interpolate(
    frame,
    [delay, delay + 0.6 * fps],
    [0, score],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = interpolate(frame, [delay, delay + 0.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barColor =
    score >= 85 ? "#59D98B" : score >= 70 ? "#E9A45F" : "#E36A50";

  return (
    <div
      style={{
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 10,
      }}
    >
      <div
        style={{
          width: 200,
          fontSize: 14,
          color: "#A9AAA3",
          textAlign: "right",
          fontFamily: "'JetBrains Mono', monospace",
          flexShrink: 0,
        }}
      >
        {name}
      </div>
      <div
        style={{
          flex: 1,
          height: 8,
          backgroundColor: "#1A1D1A",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${barWidth}%`,
            height: "100%",
            backgroundColor: barColor,
            borderRadius: 4,
          }}
        />
      </div>
      <div
        style={{
          width: 40,
          fontSize: 16,
          fontWeight: 700,
          color: "#F2EFE6",
          fontFamily: "'JetBrains Mono', monospace",
          textAlign: "right",
        }}
      >
        {Math.round(barWidth)}
      </div>
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 0.4 * fps], [20, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scores = [96, 94, 92, 95, 88, 97, 90, 92];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B09",
        padding: "60px 120px",
        fontFamily:
          "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#59D98B",
            letterSpacing: 3,
            textTransform: "uppercase",
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: 8,
          }}
        >
          8 WEIGHTED DIMENSIONS
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: "#F2EFE6",
            letterSpacing: -2,
          }}
        >
          Beyond the star rating
        </div>
      </div>

      {/* Dimension bars */}
      <div style={{ marginTop: 20 }}>
        {DIMENSIONS.map((dim, i) => (
          <DimensionBar
            key={dim.name}
            name={dim.name}
            weight={dim.weight}
            score={scores[i]}
            delay={Math.floor((0.3 + i * 0.12) * fps)}
          />
        ))}
      </div>

      {/* Bottom note */}
      <Sequence from={Math.floor(2 * fps)}>
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 120,
            right: 120,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 16,
              color: "#767873",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Model: RESTAURANT_V1.0 · Mumbai Registry
          </div>
          <div
            style={{
              fontSize: 14,
              color: "#A9AAA3",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Deterministic math · No AI black boxes
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
