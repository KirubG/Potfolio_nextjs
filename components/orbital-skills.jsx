"use client";
import { useEffect, useState } from "react";
import { technologies } from "@/constants";
import Image from "next/image";

export default function OrbitalSkills() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.5);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getOrbitRadius = (orbit) => {
    return orbit === 1 ? 120 : 192;
  };

  const getIconPosition = (angle, orbit, currentRotation) => {
    const radius = getOrbitRadius(orbit);
    const rotationMultiplier = orbit === 1 ? 1 : -0.7;
    const totalAngle =
      (angle + currentRotation * rotationMultiplier) * (Math.PI / 180);

    return {
      x: Math.cos(totalAngle) * radius,
      y: Math.sin(totalAngle) * radius,
    };
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-[-1]">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Central orb with letter K */}
      <div className="relative z-10 opacity-15">
        {/* Main orb */}
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-2xl">
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
            <span className="text-white text-3xl font-bold font-ia-extrabold">
              K
            </span>
          </div>
        </div>

        {/* Orbital rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Inner orbit ring */}
          <div
            className="absolute border border-purple-400/20 rounded-full"
            style={{ width: "240px", height: "240px" }}
          />

          {/* Outer orbit ring */}
          <div
            className="absolute border border-purple-400/10 rounded-full"
            style={{ width: "384px", height: "384px" }}
          />
        </div>

        {/* Technology icons */}
        {technologies.map((tech, index) => {
          const position = getIconPosition(tech.angle, tech.orbit, rotation);

          return (
            <div
              key={index}
              className="absolute w-12 h-12 flex items-center justify-center transition-all duration-100"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                left: "50%",
                top: "50%",
                marginLeft: "-24px",
                marginTop: "-24px",
              }}
            >
              {/* Icon container with glow */}
              <div className="relative group">
                <div className="absolute inset-0 bg-purple-500/20 rounded-lg blur-sm group-hover:bg-purple-400/30 transition-colors" />
                <div className="relative w-10 h-10 bg-slate-800/80 backdrop-blur-sm rounded-lg border border-purple-400/30 flex items-center justify-center group-hover:border-purple-400/50 transition-colors overflow-hidden">
                  <Image
                    src={tech.icon || "/placeholder.svg"}
                    alt={tech.name}
                    width={20}
                    height={20}
                    className="w-8 h-8 rounded"
                  />
                </div>

                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-purple-400/30">
                  {tech.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
