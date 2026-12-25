"use client";

import { useEffect, useState } from "react";
import {
  ShaderGradient,
  ShaderGradientCanvas,
} from "@shadergradient/react";

export default function ShaderGradientBg() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const checkDark = () => setIsDark(root.classList.contains("dark"));

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <ShaderGradientCanvas
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <ShaderGradient
          animate="on"
          axesHelper="off"
          brightness={isDark ? 1.2 : 1.3}
          cAzimuthAngle={180}
          cDistance={3.6}
          cPolarAngle={90}
          cameraZoom={1}
          color1={isDark ? "#121317" : "#DCEAF5"}
          color2={isDark ? "#95D0FD" : "#95D0FD"}
          color3={isDark ? "#DCEAF5" : "#FFFFFF"}
          // color1={isDark ? "#0B132B" : "#DCEAF5"}
          // color2={isDark ? "#1C3D5A" : "#95D0FD"}
          // color3={isDark ? "#5BC0EB" : "#FFFFFF"}
          destination="onCanvas"
          embedMode="off"
          envPreset="city"
          format="gif"
          fov={45}
          frameRate={10}
          gizmoHelper="hide"
          grain="off"
          lightType="3d"
          pixelDensity={1}
          positionX={-1.4}
          positionY={0}
          positionZ={0}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          reflection={0.1}
          rotationX={0}
          rotationY={10}
          rotationZ={50}
          shader="defaults"
          type="plane"
          uAmplitude={1}
          uDensity={1.3}
          uFrequency={5.5}
          uSpeed={0.2}
          uStrength={2}
          uTime={0}
          wireframe={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
