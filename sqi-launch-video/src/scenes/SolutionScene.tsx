import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
} from "remotion";

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo mark animation
  const logoScale = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

  const logoOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title text
  const titleOpacity = interpolate(frame, [0.4 * fps, 0.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0.4 * fps, 0.7 * fps], [40, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline
  const taglineOpacity = interpolate(frame, [0.8 * fps, 1.1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Green accent line
  const lineWidth = interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 400], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(89,217,139,0.06) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* SQI Logo Mark */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          width: 120,
          height: 120,
          borderRadius: 20,
          backgroundColor: "#59D98B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
          boxShadow: "0 0 80px rgba(89, 217, 139, 0.3)",
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: "#090B09",
            letterSpacing: -2,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          SQI
        </span>
      </div>

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#F2EFE6",
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          Service Quality
          <br />
          <span style={{ color: "#59D98B" }}>Intelligence</span>
        </div>
      </div>

      {/* Green accent line */}
      <div
        style={{
          width: lineWidth,
          height: 3,
          backgroundColor: "#59D98B",
          borderRadius: 2,
          marginTop: 30,
          marginBottom: 30,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          fontSize: 32,
          color: "#A9AAA3",
          textAlign: "center",
          maxWidth: 700,
          lineHeight: 1.5,
        }}
      >
        The quality measurement system that sees what
        <br />
        <span style={{ color: "#F2EFE6", fontWeight: 600 }}>
          star ratings miss
        </span>
        .
      </div>
    </AbsoluteFill>
  );
};
