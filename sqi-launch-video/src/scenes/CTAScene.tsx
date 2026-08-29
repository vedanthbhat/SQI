import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
} from "remotion";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo pulse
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

  // Headline
  const headlineOpacity = interpolate(
    frame,
    [0.4 * fps, 0.8 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const headlineY = interpolate(frame, [0.4 * fps, 0.8 * fps], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline
  const taglineOpacity = interpolate(
    frame,
    [0.9 * fps, 1.3 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // CTA button
  const ctaOpacity = interpolate(frame, [1.5 * fps, 1.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaScale = interpolate(frame, [1.5 * fps, 1.8 * fps], [0.9, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

  // Subtle floating particles
  const particleOpacity = interpolate(frame, [0.5 * fps, 1 * fps], [0, 0.15], {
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
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(89,217,139,0.08) 0%, transparent 60%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Floating accent dots */}
      {[
        { x: 200, y: 150, size: 6 },
        { x: 1600, y: 200, size: 4 },
        { x: 300, y: 800, size: 5 },
        { x: 1500, y: 750, size: 3 },
        { x: 900, y: 100, size: 4 },
      ].map((dot, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            borderRadius: "50%",
            backgroundColor: "#59D98B",
            opacity: particleOpacity,
          }}
        />
      ))}

      {/* SQI Logo Mark */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          width: 100,
          height: 100,
          borderRadius: 18,
          backgroundColor: "#59D98B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
          boxShadow: "0 0 60px rgba(89, 217, 139, 0.25)",
        }}
      >
        <span
          style={{
            fontSize: 40,
            fontWeight: 800,
            color: "#090B09",
            letterSpacing: -2,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          SQI
        </span>
      </div>

      {/* Headline */}
      <div
        style={{
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: "#F2EFE6",
            letterSpacing: -3,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Know the quality
          <br />
          behind the{" "}
          <span style={{ color: "#59D98B" }}>rating</span>
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          fontSize: 24,
          color: "#A9AAA3",
          marginTop: 24,
          textAlign: "center",
          maxWidth: 600,
          lineHeight: 1.5,
        }}
      >
        Evidence-based service quality intelligence
        <br />
        for restaurants and hotels across India.
      </div>

      {/* CTA Button */}
      <div
        style={{
          opacity: ctaOpacity,
          transform: `scale(${ctaScale})`,
          marginTop: 48,
          padding: "16px 40px",
          backgroundColor: "#59D98B",
          borderRadius: 8,
          fontSize: 20,
          fontWeight: 700,
          color: "#090B09",
          letterSpacing: 1,
          boxShadow: "0 0 40px rgba(89, 217, 139, 0.3)",
        }}
      >
        Explore SQI →
      </div>

      {/* Bottom branding */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          fontSize: 14,
          color: "#767873",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: 1,
        }}
      >
        SQI · Service Quality Intelligence · V1.0
      </div>
    </AbsoluteFill>
  );
};
