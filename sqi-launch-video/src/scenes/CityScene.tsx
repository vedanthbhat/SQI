import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
} from "remotion";

const CITIES = [
  { name: "Mumbai", restaurants: 25, hotels: 20, emoji: "🏙️" },
  { name: "Delhi", restaurants: 5, hotels: 2, emoji: "🕌" },
  { name: "Bangalore", restaurants: 5, hotels: 2, emoji: "🌿" },
  { name: "Goa", restaurants: 5, hotels: 2, emoji: "🏖️" },
];

export const CityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 0.4 * fps], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Counter animation for total
  const totalTarget = 66;
  const totalProgress = interpolate(
    frame,
    [0.8 * fps, 1.8 * fps],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const totalCurrent = Math.round(totalProgress * totalTarget);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B09",
        padding: "80px 120px",
        fontFamily:
          "'Plus Jakarta Sans', 'SF Pro Display', -apple-system, sans-serif",
      }}
    >
      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 50,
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
          EXPANDING ACROSS INDIA
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "#F2EFE6",
            letterSpacing: -2,
          }}
        >
          <span style={{ color: "#59D98B" }}>{totalCurrent}</span>{" "}
          calibrated properties
        </div>
      </div>

      {/* City cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          marginTop: 20,
        }}
      >
        {CITIES.map((city, i) => {
          const delay = (0.5 + i * 0.2) * fps;
          const cardOpacity = interpolate(
            frame,
            [delay, delay + 0.3 * fps],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const cardScale = interpolate(
            frame,
            [delay, delay + 0.4 * fps],
            [0.9, 1],
            {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }
          );

          return (
            <div
              key={city.name}
              style={{
                opacity: cardOpacity,
                transform: `scale(${cardScale})`,
                padding: "28px 32px",
                backgroundColor: "#121512",
                border: "1px solid #272A26",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontSize: 40 }}>{city.emoji}</div>
              <div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#F2EFE6",
                  }}
                >
                  {city.name}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: "#A9AAA3",
                    fontFamily: "'JetBrains Mono', monospace",
                    marginTop: 4,
                  }}
                >
                  {city.restaurants}R · {city.hotels}H ·{" "}
                  {city.restaurants + city.hotels} total
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom tag */}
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
            fontSize: 14,
            color: "#767873",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          + 45 Mumbai restaurants & hotels
        </div>
        <div
          style={{
            fontSize: 14,
            color: "#59D98B",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
          }}
        >
          Live scoring · Deterministic math
        </div>
      </div>
    </AbsoluteFill>
  );
};
