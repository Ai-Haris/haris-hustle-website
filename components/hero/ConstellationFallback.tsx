"use client";

// Static gradient shown on mobile and during SSR — no 3D dependency
export default function ConstellationFallback() {
  return (
    <div
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(6,182,212,0.12) 0%, rgba(8,145,178,0.05) 40%, transparent 70%)",
      }}
    >
      {/* Decorative nodes — pure CSS */}
      <div
        className="absolute"
        style={{
          top: "30%",
          right: "20%",
          width: 8,
          height: 8,
          borderRadius: 2,
          background: "#f97316",
          boxShadow: "0 0 12px rgba(249,115,22,0.5)",
          animation: "statusPulse 2.5s ease-in-out infinite",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "50%",
          right: "35%",
          width: 6,
          height: 6,
          borderRadius: 2,
          background: "#3ecf8e",
          boxShadow: "0 0 10px rgba(62,207,142,0.4)",
          animation: "statusPulse 3s ease-in-out infinite 0.8s",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "65%",
          right: "25%",
          width: 6,
          height: 6,
          borderRadius: 2,
          background: "#229ED9",
          boxShadow: "0 0 10px rgba(34,158,217,0.4)",
          animation: "statusPulse 2.8s ease-in-out infinite 1.4s",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "42%",
          right: "15%",
          width: 5,
          height: 5,
          borderRadius: 2,
          background: "#8b5cf6",
          boxShadow: "0 0 8px rgba(139,92,246,0.4)",
          animation: "statusPulse 3.2s ease-in-out infinite 0.3s",
        }}
      />
    </div>
  );
}
