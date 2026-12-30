import { cn } from "@/lib/utils";

type SkyPreset = "dawn" | "haze" | "dusk" | "mist";

const PRESETS: Record<SkyPreset, { colors: string[]; warm: string; cloud: string }> = {
  dawn: {
    colors: ["#91b7e7", "#b1cbec", "#d8dbe2", "#f8dcc6"],
    warm: "#f5ddca",
    cloud: "#f8f6f2",
  },
  haze: {
    colors: ["#669ddf", "#89b5e6", "#b3d0ef", "#deeaf5"],
    warm: "#fafbfc",
    cloud: "#f9fbfe",
  },
  dusk: {
    colors: ["#8286cb", "#b39dc6", "#e6a7a1", "#fba776"],
    warm: "#f9c8b3",
    cloud: "#efe2e8",
  },
  mist: {
    colors: ["#cdc7e5", "#d6cae0", "#ecd5d4", "#f9dbc5"],
    warm: "#f7dac7",
    cloud: "#fbf6f3",
  },
};

/**
 * A soft animated sky drawn in CSS: a vertical gradient, a warm haze from the
 * lower right and drifting cloud banks. No canvas, image or SVG filter, so it
 * paints fast and pauses for reduced motion.
 */
export function SkyGradient({
  preset = "dawn",
  className,
  opacity = 1,
}: {
  preset?: SkyPreset;
  className?: string;
  opacity?: number;
}) {
  const look = PRESETS[preset];
  const cloud = (x: string, y: string, size: string, reverse = false) => (
    <div
      className="absolute rounded-full motion-reduce:animate-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: `radial-gradient(closest-side, ${look.cloud} 0%, color-mix(in oklab, ${look.cloud} 55%, transparent) 45%, transparent 100%)`,
        animation: `${reverse ? "sky-drift-rev" : "sky-drift"} ${reverse ? 30 : 24}s ease-in-out infinite alternate`,
      }}
    />
  );

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none overflow-hidden", className)}
      style={{ opacity }}
    >
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, ${look.colors.join(", ")})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 75% 65% at 88% 100%, ${look.warm} 0%, transparent 70%)`,
        }}
      />
      <div className="absolute inset-0">
        {cloud("48%", "-18%", "62%")}
        {cloud("-14%", "28%", "46%", true)}
        {cloud("66%", "36%", "40%", true)}
      </div>
    </div>
  );
}
