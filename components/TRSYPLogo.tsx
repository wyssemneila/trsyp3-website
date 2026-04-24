"use client";

interface Props {
  size?: number;
}

export default function TRSYPLogo({ size = 28 }: Props) {
  const dotSize = Math.max(4, size * 0.14);

  function Dot({ color }: { color: string }) {
    return (
      <span
        style={{
          display: "inline-block",
          width: dotSize,
          height: dotSize,
          background: color,
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: 0,
        userSelect: "none",
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-logo)",
          fontWeight: 800,
          fontSize: size,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "var(--white)",
          lineHeight: 1,
        }}
      >
        TRSYP
      </span>
      <div
        style={{
          display: "flex",
          gap: dotSize * 0.5,
          marginLeft: dotSize * 0.6,
          marginBottom: dotSize * 1.1,
          alignItems: "center",
        }}
      >
        <Dot color="var(--teal)" />
        <Dot color="var(--pink)" />
        <Dot color="var(--teal)" />
      </div>
    </div>
  );
}
