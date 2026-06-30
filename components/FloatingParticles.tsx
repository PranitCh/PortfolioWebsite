"use client";

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 -z-10 opacity-30">
      <div className="w-full h-full bg-gradient-to-br from-blue-900 via-black to-purple-900 animate-pulse" />
    </div>
  );
}